import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/components/ui/cn';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'gradient' | 'glass' | 'neon';
  glow?: boolean;
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    { className, variant = 'default', glow = false, hover = true, ...props },
    ref
  ) => {
    const variants = {
      default: 'bg-white shadow-sm dark:bg-[oklch(0.205_0_0)] border-0',
      gradient:
        'bg-gradient-to-br from-blue-50 to-indigo-100 border-0 shadow-sm',
      glass: 'bg-white/80 backdrop-blur-md border-0 shadow-lg',
      neon: 'bg-slate-900 border-2 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.3)]',
    };

    const glowEffect = glow ? 'shadow-2xl shadow-blue-500/20' : '';

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl p-6 transition-all duration-300',
          variants[variant],
          glowEffect,
          hover && 'hover:shadow-lg hover:scale-[1.02] transform-gpu',
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';

// Animated version
export type MotionCardProps = CardProps &
  Omit<HTMLMotionProps<'div'>, 'children'>;

const MotionCard = motion.create(Card);

// Card components
const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5 pb-6', className)}
      {...props}
    />
  )
);
CardHeader.displayName = 'CardHeader';

const CardTitle = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      'text-2xl font-semibold leading-none tracking-tight',
      className
    )}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm text-gray-600', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('pt-0', className)} {...props} />
  )
);
CardContent.displayName = 'CardContent';

const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center pt-6', className)}
      {...props}
    />
  )
);
CardFooter.displayName = 'CardFooter';

export {
  Card,
  MotionCard,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};
