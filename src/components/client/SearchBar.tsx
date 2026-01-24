import React, { memo } from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  onChange?: (value: string) => void;
  value?: string;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = memo(({
  onSearch,
  onChange,
  value,
  placeholder = 'Search products...',
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (onChange) onChange(val);
    if (onSearch) onSearch(val);
  };

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        type="text"
        placeholder={placeholder}
        value={value || ''}
        onChange={handleChange}
        className="pl-10"
        aria-label="Search products"
      />
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
