<?php

namespace App\Http\Controllers\Users;

use App\Exceptions\ErrorHandlerException;
use App\Http\Controllers\Controller;
use App\Http\Resources\Users\AuthenticationResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;

class AuthenticationController extends Controller
{
    /**
     * Login rate limit configuration.
     */
    private const LOGIN_MAX_ATTEMPTS = 5;

    private const LOGIN_DECAY_SECONDS = 180;

    /**
     * Authenticate user.
     */
    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'username' => ['required', 'string'],
            'password' => ['required', 'string'],
        ]);

        // Generate a rate-limit key using username and IP address.
        $username = mb_strtolower(trim($validated['username']));

        $rateLimitKey = 'login:' . hash(
            'sha256',
            $username . '|' . $request->ip()
        );

        // Check whether the login attempts have exceeded the limit.
        if (RateLimiter::tooManyAttempts(
            $rateLimitKey,
            self::LOGIN_MAX_ATTEMPTS
        )) {
            $seconds = RateLimiter::availableIn($rateLimitKey);

            throw new ErrorHandlerException(
                $this->getRateLimitMessage($seconds),
                Response::HTTP_TOO_MANY_REQUESTS
            );
        }

        $guard = Auth::guard('web');

        // Determine whether the user entered an email or username.
        $loginField = filter_var(
            $validated['username'],
            FILTER_VALIDATE_EMAIL
        ) ? 'email' : 'username';

        // Prepare authentication credentials.
        $credentials = [
            $loginField => $validated['username'],
            'password' => $validated['password'],
        ];

        // Authenticate credentials.
        if (!$guard->attempt(
            $credentials,
            (bool) ($validated['remember'] ?? false)
        )) {
            // Record failed login attempt.
            RateLimiter::hit(
                $rateLimitKey,
                self::LOGIN_DECAY_SECONDS
            );

            // Check whether this attempt reached the limit.
            if (RateLimiter::tooManyAttempts(
                $rateLimitKey,
                self::LOGIN_MAX_ATTEMPTS
            )) {
                $seconds = RateLimiter::availableIn($rateLimitKey);

                throw new ErrorHandlerException(
                    $this->getRateLimitMessage($seconds),
                    Response::HTTP_TOO_MANY_REQUESTS
                );
            }

            throw new ErrorHandlerException(
                'The provided credentials are incorrect.',
                Response::HTTP_UNAUTHORIZED
            );
        }

        // Clear failed attempts after successful authentication.
        RateLimiter::clear($rateLimitKey);

        // Regenerate session ID to prevent session fixation.
        $request->session()->regenerate();

        $user = $guard->user();

        return response()->json([
            'message' => 'Login successful.',
            'user' => new AuthenticationResource($user),
        ], Response::HTTP_OK);
    }

    /**
     * Generate a readable login rate-limit message.
     */
    private function getRateLimitMessage(int $seconds): string
    {
        $seconds = max(1, $seconds);

        $minutes = intdiv($seconds, 60);
        $remainingSeconds = $seconds % 60;

        $duration = [];

        if ($minutes > 0) {
            $duration[] = $minutes . ' ' .
                ($minutes === 1 ? 'minute' : 'minutes');
        }

        if ($remainingSeconds > 0) {
            $duration[] = $remainingSeconds . ' ' .
                ($remainingSeconds === 1 ? 'second' : 'seconds');
        }

        $waitTime = implode(' and ', $duration);

        return "Too many login attempts. Please try again in {$waitTime}.";
    }

    /**
     * Retrieve authenticated user.
     */
    public function me(Request $request): JsonResponse
    {
        $user = $request->user();

        // Handle unauthenticated requests.
        if (!$user) {
            throw new ErrorHandlerException(
                'Unauthenticated.',
                Response::HTTP_UNAUTHORIZED
            );
        }

        return response()->json([
            'message' => 'User information retrieved successfully.',
            'user' => new AuthenticationResource($user),
        ], Response::HTTP_OK);
    }

    /**
     * Logout authenticated user.
     */
    public function logout(Request $request): JsonResponse
    {
        // Logout authentication guard.
        Auth::guard('web')->logout();

        // Invalidate current session.
        $request->session()->invalidate();

        // Generate a new CSRF token.
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Logout successful.',
        ], Response::HTTP_OK);
    }
}
