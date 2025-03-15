
import { cn } from "@/lib/utils";

export type TransitionStyles = {
  initial?: Record<string, any>;
  animate?: Record<string, any>;
  exit?: Record<string, any>;
  className?: string;
};

export const fadeIn = ({ className }: { className?: string } = {}): TransitionStyles => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  className: cn("transition-opacity duration-300", className),
});

export const slideUp = ({ className }: { className?: string } = {}): TransitionStyles => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
  className: cn("transition-all duration-300", className),
});

export const slideDown = ({ className }: { className?: string } = {}): TransitionStyles => ({
  initial: { opacity: 0, y: -10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  className: cn("transition-all duration-300", className),
});

export const scaleIn = ({ className }: { className?: string } = {}): TransitionStyles => ({
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
  className: cn("transition-all duration-300", className),
});

export const slideInRight = ({ className }: { className?: string } = {}): TransitionStyles => ({
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
  className: cn("transition-all duration-300", className),
});

export const slideInLeft = ({ className }: { className?: string } = {}): TransitionStyles => ({
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  className: cn("transition-all duration-300", className),
});
