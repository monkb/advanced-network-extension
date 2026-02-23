import React from 'react';
import { RequestType } from '../../common/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sun, Moon, Search, X } from 'lucide-react';

interface FilterBarProps {
  selectedTypes: RequestType[];
  onToggleType: (type: RequestType) => void;
  onClear: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  selectedTypes,
  onToggleType,
  onClear,
  theme,
  onToggleTheme,
  searchTerm,
  onSearchTermChange,
}) => {
  const types: { label: string; value: RequestType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Fetch/XHR', value: 'fetch' },
    { label: 'JS', value: 'js' },
    { label: 'CSS', value: 'css' },
    { label: 'Img', value: 'image' },
    { label: 'Media', value: 'media' },
    { label: 'Font', value: 'font' },
    { label: 'Doc', value: 'doc' },
    { label: 'WS', value: 'websocket' },
    { label: 'Other', value: 'other' },
  ];

  return (
    <div className="flex items-center space-x-2 p-1 bg-background border-b border-border h-9">
      <div className="flex items-center space-x-1 shrink-0">
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="h-7 px-2 text-destructive hover:text-destructive hover:bg-destructive/10 text-[10px]"
        >
          Clear
        </Button>
        <div className="h-4 w-[1px] bg-border mx-1" />
      </div>

      <div className="flex items-center space-x-1 overflow-x-auto whitespace-nowrap no-scrollbar flex-1">
        {types.map((type) => (
          <Button
            key={type.value}
            variant={selectedTypes.includes(type.value) ? "default" : "ghost"}
            size="sm"
            onClick={() => onToggleType(type.value)}
            className={cn(
              "h-7 px-2 text-[10px] transition-colors",
              !selectedTypes.includes(type.value) && "text-muted-foreground hover:text-foreground hover:bg-accent"
            )}
          >
            {type.label}
          </Button>
        ))}
      </div>

      <div className="flex items-center space-x-2 shrink-0 pr-1">
        <div className="relative h-7 flex items-center bg-accent rounded-md px-2">
          <Search className="h-3 w-3 text-muted-foreground mr-1" />
          <input
            type="text"
            placeholder="Filter Host/Path..."
            value={searchTerm}
            onChange={(e) => onSearchTermChange(e.target.value)}
            className="bg-transparent border-none outline-none text-[10px] w-32 text-foreground placeholder:text-muted-foreground"
          />
          {searchTerm && (
            <button onClick={() => onSearchTermChange('')} className="ml-1 text-muted-foreground hover:text-foreground">
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleTheme}
          className="h-7 w-7 text-muted-foreground hover:text-foreground"
        >
          {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </Button>
      </div>
    </div>
  );
};

export default FilterBar;
