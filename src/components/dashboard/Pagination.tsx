import {
  Pagination as PaginationRoot,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useI18n } from '@/components/I18nProvider';

type PaginationProps = Readonly<{
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  pageSizeOptions?: number[];
}>;

export default function Pagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
}: PaginationProps) {
  const { t } = useI18n();
  const totalPages = Math.ceil(totalItems / pageSize);
  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  const getPageNumbers = () => {
    if (totalPages <= 1) return []; // No pagination needed
    if (totalPages <= 5) {
      // Show all pages if total is small
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const delta = 1;
    const range = [];
    const rangeWithDots = [];

    // Get the range of pages around current page
    for (
      let i = Math.max(2, page - delta);
      i <= Math.min(totalPages - 1, page + delta);
      i++
    ) {
      range.push(i);
    }

    // Always show first page
    rangeWithDots.push(1);

    // Add ellipsis if needed for start
    if (page - delta > 2) {
      rangeWithDots.push('ellipsis-start');
    }

    // Add the range
    rangeWithDots.push(...range);

    // Add ellipsis if needed for end
    if (page + delta < totalPages - 1) {
      rangeWithDots.push('ellipsis-end');
    }

    // Always show last page (only if not already included)
    if (
      totalPages > 1 &&
      rangeWithDots[rangeWithDots.length - 1] !== totalPages
    ) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  if (totalItems === 0) {
    return (
      <div className='flex items-center justify-between px-2 py-4'>
        <div className='text-sm text-gray-500'>{t('noItemsToDisplay')}</div>
      </div>
    );
  }

  return (
    <div className='flex items-center justify-between px-2 py-4 gap-4'>
      <div className='flex items-center gap-6'>
        <div className='text-sm text-gray-700'>
          {t('showing')} {startItem} {t('to')} {endItem} {t('of')} {totalItems}{' '}
          {t('items')}
        </div>
      </div>

      <PaginationRoot>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => onPageChange(page - 1)}
              className={
                page === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'
              }
            />
          </PaginationItem>

          {getPageNumbers().map((pageNum, idx) => (
            <PaginationItem key={idx}>
              {pageNum === 'ellipsis-start' || pageNum === 'ellipsis-end' ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  onClick={() => onPageChange(pageNum as number)}
                  isActive={pageNum === page}
                  className='cursor-pointer'
                >
                  {pageNum}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}

          <PaginationItem>
            <PaginationNext
              onClick={() => onPageChange(page + 1)}
              className={
                page === totalPages
                  ? 'pointer-events-none opacity-50'
                  : 'cursor-pointer'
              }
            />
          </PaginationItem>
        </PaginationContent>
      </PaginationRoot>
    </div>
  );
}
