import { ChevronUp, ChevronDown } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';

interface TableHeaderProps {
  currency: string;
  sortKey: string | null;
  sortDir: 'asc' | 'desc';
  onSort: (key: string) => void;
}

export const TableHeader = ({
  currency,
  sortKey,
  sortDir,
  onSort,
}: TableHeaderProps) => {
  const { t } = useI18n();

  const columns = [
    { key: 'favorite', label: '№', align: 'left' as const, sortable: false },
    {
      key: 'symbol',
      label: t('coin'),
      align: 'left' as const,
      sortable: true,
    },
    {
      key: 'price',
      label: t('price'),
      align: 'left' as const,
      sortable: true,
    },
    {
      key: 'changePct',
      label: t('change'),
      align: 'left' as const,
      sortable: true,
    },
    {
      key: 'volume',
      label: t('volume'),
      align: 'left' as const,
      sortable: true,
    },
    {
      key: 'quoteVolume',
      label: t('marketCap'),
      align: 'left' as const,
      sortable: true,
    },
    {
      key: '',
      label: t('chart'),
      align: 'right' as const,
      sortable: false,
    },
  ];

  const getAlignClass = (align?: string) => {
    switch (align) {
      case 'center':
        return 'justify-center';
      case 'right':
        return 'justify-end';
      default:
        return 'justify-start';
    }
  };

  const getTextAlign = (align?: string) => {
    switch (align) {
      case 'center':
        return 'text-center';
      case 'right':
        return 'text-right';
      default:
        return 'text-left';
    }
  };

  return (
    <thead className='border-b border-gray-200 dark:border-gray-700'>
      <tr>
        {columns.map((column) => (
          <th
            key={column.key}
            className={`px-4 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider ${getTextAlign(
              column.align
            )}`}
          >
            {column.sortable !== false ? (
              <button
                className={`flex items-center gap-1 ${getAlignClass(
                  column.align
                )} w-full hover:text-gray-700 dark:hover:text-gray-200 transition-colors group`}
                onClick={() => onSort(column.key)}
              >
                <span>{column.label}</span>
                <div className='flex flex-col -space-y-1'>
                  <ChevronUp
                    className={`w-3 h-3 transition-colors ${
                      sortKey === column.key && sortDir === 'asc'
                        ? 'text-emerald-500'
                        : 'text-gray-400 group-hover:text-gray-600'
                    }`}
                  />
                  <ChevronDown
                    className={`w-3 h-3 transition-colors ${
                      sortKey === column.key && sortDir === 'desc'
                        ? 'text-red-500'
                        : 'text-gray-400 group-hover:text-gray-600'
                    }`}
                  />
                </div>
              </button>
            ) : (
              <span>{column.label}</span>
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
};
