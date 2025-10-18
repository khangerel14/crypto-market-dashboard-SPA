'use client';

import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

type SearchBarProps = Readonly<{
  query: string;
  onQueryChange: (query: string) => void;
  placeholder?: string;
}>;

export function SearchBar({
  query,
  onQueryChange,
  placeholder,
}: SearchBarProps) {
  const handleClear = () => {
    onQueryChange('');
  };

  return (
    <div className='relative w-full max-w-sm'>
      <div className='relative'>
        <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
        <Input
          type='text'
          placeholder={placeholder}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className='pl-10 pr-10'
        />
        {query && (
          <Button
            variant='ghost'
            size='sm'
            className='absolute right-1 top-1/2 h-6 w-6 -translate-y-1/2 p-0 hover:bg-gray-100 dark:hover:bg-gray-800'
            onClick={handleClear}
          >
            <X className='h-3 w-3' />
          </Button>
        )}
      </div>
    </div>
  );
}
