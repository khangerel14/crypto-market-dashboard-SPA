'use client';

import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface Option {
  value: string;
  label: string;
}

type SettingSelectProps = Readonly<{
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  onItemClick?: () => void;
  placeholder?: string;
}>;

export function SettingSelect({
  label,
  options,
  value,
  onChange,
  onItemClick,
  placeholder = 'Select an option',
}: SettingSelectProps) {
  const [open, setOpen] = useState(false);

  const selectedOption = options.find((option) => option.value === value);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setOpen(false);
    onItemClick?.();
  };

  return (
    <div className='space-y-2'>
      <label className='text-sm font-medium text-gray-700 dark:text-gray-300'>
        {label}
      </label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant='ghost' className='w-full justify-between'>
            <span className='truncate'>
              {selectedOption?.label || placeholder}
            </span>
            <ChevronDown className='h-4 w-4 opacity-50' />
          </Button>
        </PopoverTrigger>
        <PopoverContent className='w-full min-w-[200px] p-1'>
          {options.map((option) => (
            <button
              key={option.value}
              className='flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-800'
              onClick={() => handleSelect(option.value)}
            >
              <span>{option.label}</span>
              {value === option.value && (
                <Check className='h-4 w-4 text-blue-600' />
              )}
            </button>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  );
}
