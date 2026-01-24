import React, { memo } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

interface FilterOption {
  id?: string;
  label: string;
  value: string;
}

interface FilterGroup {
  title?: string;
  options: FilterOption[];
  [key: string]: any;
}

type FiltersType = 
  | { [key: string]: FilterOption[] }
  | FilterGroup[];

interface FilterSidebarProps {
  filters: FiltersType;
  selectedFilters: {
    [key: string]: string[];
  };
  onFilterChange: (filterName: string, values: string[]) => void;
  onClear?: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = memo(({
  filters,
  selectedFilters,
  onFilterChange,
  onClear,
}) => {
  // Convert array format to object format if needed
  const normalizedFilters: { [key: string]: FilterOption[] } = Array.isArray(filters)
    ? filters.reduce((acc, group) => {
        const key = group.title || Object.keys(group)[0];
        acc[key] = group.options || group[Object.keys(group)[0]];
        return acc;
      }, {} as { [key: string]: FilterOption[] })
    : filters;

  return (
    <div className="space-y-6">
      {Object.entries(normalizedFilters).map(([filterName, options]) => (
        <div key={filterName}>
          <h3 className="font-semibold text-sm mb-3 text-foreground">{filterName}</h3>
          <div className="space-y-2">
            {options.map((option) => {
              const isChecked = selectedFilters[filterName]?.includes(option.value) || false;
              return (
                <div key={option.value} className="flex items-center gap-2">
                  <Checkbox
                    id={`${filterName}-${option.value}`}
                    checked={isChecked}
                    onCheckedChange={(checked) => {
                      const currentValues = selectedFilters[filterName] || [];
                      const newValues = checked
                        ? [...currentValues, option.value]
                        : currentValues.filter((v) => v !== option.value);
                      onFilterChange(filterName, newValues);
                    }}
                  />
                  <Label 
                    htmlFor={`${filterName}-${option.value}`} 
                    className="text-sm cursor-pointer text-foreground"
                  >
                    {option.label}
                  </Label>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {onClear && (
        <button
          onClick={onClear}
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
});

FilterSidebar.displayName = 'FilterSidebar';

export default FilterSidebar;
