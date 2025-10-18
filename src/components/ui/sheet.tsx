import { forwardRef, HTMLAttributes } from 'react';
import { motion, AnimatePresence, HTMLMotionProps } from 'framer-motion';
import { XIcon } from 'lucide-react';
import { cn } from '@/components/ui/cn';
import { useEffect } from 'react';

// Update SheetProps to extend HTMLMotionProps<"div">
interface SheetProps extends HTMLMotionProps<'div'> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: 'left' | 'right' | 'top' | 'bottom';
}

const Sheet = forwardRef<HTMLDivElement, SheetProps>(
  (
    {
      className,
      children,
      open = false,
      onOpenChange,
      side = 'right',
      ...props
    },
    ref
  ) => {
    // Lock background scroll when sheet is open
    useEffect(() => {
      if (!open) return;
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }, [open]);

    const sideAnimations = {
      left: {
        initial: { x: '-100%' },
        animate: { x: 0 },
        exit: { x: '-100%' },
      },
      right: {
        initial: { x: '100%' },
        animate: { x: 0 },
        exit: { x: '100%' },
      },
      top: {
        initial: { y: '-100%' },
        animate: { y: 0 },
        exit: { y: '-100%' },
      },
      bottom: {
        initial: { y: '100%' },
        animate: { y: 0 },
        exit: { y: '100%' },
      },
    };

    const sideClasses = {
      left: 'left-0 top-0 h-full w-80',
      right: 'right-0 top-0 h-full w-80',
      top: 'top-0 left-0 w-full h-80',
      bottom: 'bottom-0 left-0 w-full h-80',
    };

    return (
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='fixed inset-0 z-50 bg-black/50 backdrop-blur-sm'
              onClick={() => onOpenChange?.(false)}
            />

            {/* Sheet */}
            <motion.div
              ref={ref}
              initial={sideAnimations[side].initial}
              animate={sideAnimations[side].animate}
              exit={sideAnimations[side].exit}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className={cn(
                'fixed z-50 bg-white dark:bg-gray-900 shadow-xl',
                sideClasses[side],
                className
              )}
              {...props}
            >
              {children}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }
);

Sheet.displayName = 'Sheet';

// Rest of the components remain unchanged
const SheetHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex items-center justify-between p-6 border-b border-gray-100',
        className
      )}
      {...props}
    />
  )
);
SheetHeader.displayName = 'SheetHeader';

const SheetTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn(
      'text-lg font-semibold text-gray-900 dark:text-white',
      className
    )}
    {...props}
  />
));
SheetTitle.displayName = 'SheetTitle';

const SheetContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex-1 overflow-auto overscroll-contain p-6', className)}
      {...props}
    />
  )
);
SheetContent.displayName = 'SheetContent';

const SheetClose = forwardRef<
  HTMLButtonElement,
  HTMLAttributes<HTMLButtonElement> & { onClose?: () => void }
>(({ className, onClose, ...props }, ref) => (
  <button
    ref={ref}
    onClick={onClose}
    className={cn(
      'rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-gray-100 dark:ring-offset-gray-950 dark:focus:ring-gray-800 dark:data-[state=open]:bg-gray-800',
      className
    )}
    {...props}
  >
    <XIcon className='h-4 w-4' />
    <span className='sr-only'>Close</span>
  </button>
));
SheetClose.displayName = 'SheetClose';

export { Sheet, SheetHeader, SheetTitle, SheetContent, SheetClose };
export type { SheetProps };
