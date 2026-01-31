import React, { memo, useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ChevronDown, ChevronUp, X, SlidersHorizontal } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface FilterOption {
  id?: string;
  label: string;
  value: string;
  count?: number;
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
  priceRange?: [number, number];
  onPriceChange?: (range: [number, number]) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = memo(({
  filters,
  selectedFilters,
  onFilterChange,
  onClear,
  priceRange = [0, 10000],
  onPriceChange,
}) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(Object.keys(filters))
  );
  const [localPriceRange, setLocalPriceRange] = useState<[number, number]>(priceRange);

  // Convert array format to object format if needed
  const normalizedFilters: { [key: string]: FilterOption[] } = Array.isArray(filters)
    ? filters.reduce((acc, group) => {
        const key = group.title || Object.keys(group)[0];
        acc[key] = group.options || group[Object.keys(group)[0]];
        return acc;
      }, {} as { [key: string]: FilterOption[] })
    : filters;

  const toggleSection = (sectionName: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionName)) {
        newSet.delete(sectionName);
      } else {
        newSet.add(sectionName);
      }
      return newSet;
    });
  };

  const getActiveFilterCount = () => {
    return Object.values(selectedFilters).reduce((sum, arr) => sum + arr.length, 0);
  };

  const handlePriceChange = (values: number[]) => {
    const newRange: [number, number] = [values[0], values[1]];
    setLocalPriceRange(newRange);
  };

  const applyPriceFilter = () => {
    if (onPriceChange) {
      onPriceChange(localPriceRange);
    }
  };

  return (
    <div className="space-y-1 bg-card/50 backdrop-blur-sm rounded-2xl p-4 border border-border/50">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border/50 mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-primary" />
          <h2 className="font-black text-lg text-foreground">Filters</h2>
          {getActiveFilterCount() > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-bold">
              {getActiveFilterCount()}
            </span>
          )}
        </div>
        {getActiveFilterCount() > 0 && onClear && (
          <button
            onClick={onClear}
            className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-semibold flex items-center gap-1 transition-colors"
          >
            <X className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      {/* Price Range Slider */}
      {onPriceChange && (
        <div className="pb-4 mb-4 border-b border-border/30">
          <button
            onClick={() => toggleSection('Price')}
            className="flex items-center justify-between w-full py-2 group"
          >
            <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
              PRICE RANGE
            </h3>
            {expandedSections.has('Price') ? (
              <ChevronUp className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
          
          {expandedSections.has('Price') && (
            <div className="mt-4 space-y-4">
              <Slider
                value={localPriceRange}
                min={0}
                max={10000}
                step={100}
                onValueChange={handlePriceChange}
                className="w-full"
              />
              <div className="flex items-center justify-between gap-2">
                <div className="flex-1 px-3 py-2 rounded-lg bg-muted/50 border border-border/50 text-center">
                  <span className="text-xs text-muted-foreground block">Min</span>
                  <span className="font-bold text-sm text-foreground">₹{localPriceRange[0]}</span>
                </div>
                <span className="text-muted-foreground">-</span>
                <div className="flex-1 px-3 py-2 rounded-lg bg-muted/50 border border-border/50 text-center">
                  <span className="text-xs text-muted-foreground block">Max</span>
                  <span className="font-bold text-sm text-foreground">₹{localPriceRange[1]}</span>
                </div>
              </div>
              <button
                onClick={applyPriceFilter}
                className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold text-sm"
              >
                Apply
              </button>
            </div>
          )}
        </div>
      )}

      {/* Filter Sections */}
      {Object.entries(normalizedFilters).map(([filterName, options]) => {
        const selectedCount = selectedFilters[filterName]?.length || 0;
        const isExpanded = expandedSections.has(filterName);
        
        return (
          <div key={filterName} className="pb-4 mb-1 border-b border-border/30 last:border-0">
            <button
              onClick={() => toggleSection(filterName)}
              className="flex items-center justify-between w-full py-2 group"
            >
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors uppercase tracking-wide">
                  {filterName}
                </h3>
                {selectedCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-bold">
                    {selectedCount}
                  </span>
                )}
              </div>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              )}
            </button>
            
            {isExpanded && (
              <div className="mt-3 space-y-2.5 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                {options.map((option) => {
                  const isChecked = selectedFilters[filterName]?.includes(option.value) || false;
                  return (
                    <div 
                      key={option.value} 
                      className={`flex items-center gap-2.5 p-2 rounded-lg transition-all hover:bg-muted/30 ${
                        isChecked ? 'bg-primary/10' : ''
                      }`}
                    >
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
                        className="border-2"
                      />
                      <Label 
                        htmlFor={`${filterName}-${option.value}`} 
                        className={`text-sm cursor-pointer flex-1 flex items-center justify-between ${
                          isChecked ? 'font-semibold text-foreground' : 'text-muted-foreground'
                        }`}
                      >
                        <span>{option.label}</span>
                        {option.count !== undefined && (
                          <span className="text-xs text-muted-foreground">({option.count})</span>
                        )}
                      </Label>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
});

FilterSidebar.displayName = 'FilterSidebar';

export default FilterSidebar;
