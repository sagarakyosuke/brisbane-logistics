
import type { ReactNode } from 'react';

/* =====================================================================
 * Types
 * ===================================================================== */

export type FallbackType = 'error' | 'empty';

export interface FallbackAction {
  label: string;
  onClick: () => void;
}

export interface FallbackContent {
  icon?: ReactNode;
  eyebrow?: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryAction?: FallbackAction;
}

export interface FallbackOptions {
  isError?: boolean;
  isEmpty?: boolean;
  onRetry?: () => void;
  error?: Partial<FallbackContent>;
  empty?: Partial<FallbackContent>;
}

export interface FallbackState extends FallbackContent {
  type: FallbackType;
}

/* =====================================================================
 * Hook
 * ===================================================================== */

export const useFallback = ({
  isError = false,
  isEmpty = false,
  onRetry,
  error,
  empty,
}: FallbackOptions): FallbackState | null => {
  if (isError) {
    return {
      type: 'error',
      eyebrow: 'Something went wrong',
      title: 'Unable to load content',
      description:
        'We encountered a problem while loading this content. Please try again.',
      actionLabel: 'Try Again',
      onAction: onRetry,
      ...error,
    };
  }

  if (isEmpty) {
    return {
      type: 'empty',
      eyebrow: 'Nothing to display',
      title: 'Content coming soon',
      description:
        'There is currently no content available here. Please check back soon.',
      ...empty,
    };
  }

  return null;
};

export default useFallback;
