'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { CalendarIcon, FilterIcon, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskFiltersProps {
  filters: {
    completed: string | null;
    title: string | null;
    startDate: Date | null;
    endDate: Date | null;
  };
  onFiltersChange: (filters: {
    completed: string | null;
    title: string | null;
    startDate: Date | null;
    endDate: Date | null;
  }) => void;
}

export function TaskFilters({ filters, onFiltersChange }: TaskFiltersProps) {
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);

  const handleCompletedChange = (value: string | null) => {
    onFiltersChange({
      ...filters,
      completed: value,
    });
  };

  const handleTitleChange = (value: string) => {
    onFiltersChange({
      ...filters,
      title: value || null,
    });
  };

  const handleStartDateChange = (date: Date | undefined) => {
    onFiltersChange({
      ...filters,
      startDate: date || null,
    });
  };

  const handleEndDateChange = (date: Date | undefined) => {
    onFiltersChange({
      ...filters,
      endDate: date || null,
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      completed: null,
      title: null,
      startDate: null,
      endDate: null,
    });
  };

  const hasActiveFilters =
    filters.completed !== null ||
    filters.title !== null ||
    filters.startDate !== null ||
    filters.endDate !== null;

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <div className="flex flex-wrap gap-2">
        <Button
          variant={filters.completed === null ? 'secondary' : 'default'}
          size="sm"
          onClick={() => handleCompletedChange(null)}
        >
          All
        </Button>
        <Button
          variant={filters.completed === 'false' ? 'secondary' : 'default'}
          size="sm"
          onClick={() => handleCompletedChange('false')}
        >
          Pending
        </Button>
        <Button
          variant={filters.completed === 'true' ? 'secondary' : 'default'}
          size="sm"
          onClick={() => handleCompletedChange('true')}
        >
          Completed
        </Button>
      </div>

      <div className="flex-1 min-w-[200px]">
        <Input
          placeholder="Search by title..."
          value={filters.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full"
        />
      </div>

      <div className="flex gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-[140px] justify-start text-left font-normal',
                !filters.startDate && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {filters.startDate ? (
                new Date(filters.startDate).toLocaleDateString()
              ) : (
                <span>Start date</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={filters.startDate || undefined}
              onSelect={handleStartDateChange}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-[140px] justify-start text-left font-normal',
                !filters.endDate && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {filters.endDate ? (
                new Date(filters.endDate).toLocaleDateString()
              ) : (
                <span>End date</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={filters.endDate || undefined}
              onSelect={handleEndDateChange}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilters}
          className="flex items-center gap-1"
        >
          <X className="h-4 w-4" />
          Clear
        </Button>
      )}
    </div>
  );
}