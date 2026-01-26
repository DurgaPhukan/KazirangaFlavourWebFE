import React, { useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

const Pagination = React.memo<PaginationProps>(function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}) {
  // Memoize page numbers calculation
  const pages = useMemo(() => {
    const delta = 2; // Pages to show around current
    const range: number[] = [];
    
    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      range.unshift(-1); // Ellipsis
    }
    if (currentPage + delta < totalPages - 1) {
      range.push(-2); // Ellipsis
    }

    range.unshift(1);
    if (totalPages > 1) range.push(totalPages);

    return range;
  }, [currentPage, totalPages]);

  const handlePrevious = useCallback(() => {
    onPageChange(currentPage - 1);
  }, [currentPage, onPageChange]);

  const handleNext = useCallback(() => {
    onPageChange(currentPage + 1);
  }, [currentPage, onPageChange]);

  return (
    <div className={`flex items-center justify-center gap-1 sm:gap-2 flex-wrap ${className}`}>
      <Button
        variant="outline"
        size="icon"
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className="h-8 w-8 sm:h-10 sm:w-10"
      >
        <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
      </Button>

      {pages.map((page, idx) => (
        page < 0 ? (
          <span key={`ellipsis-${idx}`} className="px-1 sm:px-2 text-muted-foreground">...</span>
        ) : (
          <Button
            key={page}
            variant={currentPage === page ? 'default' : 'outline'}
            size="sm"
            onClick={() => onPageChange(page)}
            className="h-8 w-8 sm:h-10 sm:w-10 sm:min-w-10 p-0"
          >
            {page}
          </Button>
        )
      ))}

      <Button
        variant="outline"
        size="icon"
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="h-8 w-8 sm:h-10 sm:w-10"
      >
        <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
      </Button>
    </div>
  );
});

export default Pagination;
