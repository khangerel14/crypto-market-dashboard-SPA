import * as React from 'react';
import { cn } from '@/components/ui/cn';

export function Table({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLTableElement>>) {
  return (
    <div className='relative w-full overflow-auto'>
      <table
        className={cn('w-full caption-bottom text-sm', className)}
        {...props}
      />
    </div>
  );
}

export function TableHead(
  props: Readonly<React.HTMLAttributes<HTMLTableSectionElement>>
) {
  return (
    <thead
      {...props}
      className={cn(
        '[&_th]:h-10 [&_th]:px-3 [&_th]:text-left [&_th]:font-medium bg-muted/50 border-b border-border'
      )}
    />
  );
}

export function TableBody(
  props: Readonly<React.HTMLAttributes<HTMLTableSectionElement>>
) {
  return <tbody {...props} className='[&_td]:px-3 [&_td]:py-3' />;
}

export function TableRow({
  className,
  ...props
}: Readonly<React.HTMLAttributes<HTMLTableRowElement>>) {
  return (
    <tr
      className={cn('border-b last:border-0 hover:bg-muted/50', className)}
      {...props}
    />
  );
}

export function TableHeadCell({
  className,
  ...props
}: Readonly<React.ThHTMLAttributes<HTMLTableCellElement>>) {
  return <th className={cn('text-foreground/70', className)} {...props} />;
}

export function TableCell({
  className,
  ...props
}: Readonly<React.TdHTMLAttributes<HTMLTableCellElement>>) {
  return <td className={cn('align-middle', className)} {...props} />;
}
