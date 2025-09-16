import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SearchAndSort = ({ 
  searchQuery, 
  onSearchChange, 
  sortBy, 
  onSortChange, 
  resultsCount,
  onLocationToggle,
  isLocationEnabled 
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'popularity', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'duration-asc', label: 'Shortest Duration' },
    { value: 'duration-desc', label: 'Longest Duration' },
    { value: 'newest', label: 'Newest First' },
    { value: 'alphabetical', label: 'A to Z' }
  ];

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    // Search is handled by onChange, but we can add analytics here
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className={`
          relative transition-all duration-museum ease-museum
          ${isSearchFocused ? 'ring-2 ring-ring ring-offset-2' : ''}
        `}>
          <Input
            type="search"
            placeholder="Search tours, museums, or exhibits..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            className="pl-10 pr-12 h-12 text-base"
          />
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          {searchQuery && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8"
            >
              <Icon name="X" size={16} />
            </Button>
          )}
        </div>
      </form>
      {/* Controls Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Results Count */}
        <div className="flex items-center space-x-4">
          <p className="text-sm text-muted-foreground">
            {resultsCount > 0 ? (
              <>
                <span className="font-medium text-foreground">{resultsCount}</span>
                {' '}tour{resultsCount !== 1 ? 's' : ''} found
                {searchQuery && (
                  <>
                    {' '}for "<span className="font-medium text-foreground">{searchQuery}</span>"
                  </>
                )}
              </>
            ) : (
              'No tours found'
            )}
          </p>

          {/* Location Toggle */}
          <Button
            variant={isLocationEnabled ? "default" : "outline"}
            size="sm"
            onClick={onLocationToggle}
            iconName="MapPin"
            iconPosition="left"
            iconSize={14}
            className="hidden sm:inline-flex"
          >
            {isLocationEnabled ? 'Nearby' : 'All Locations'}
          </Button>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center space-x-3">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            Sort by:
          </span>
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={onSortChange}
            className="w-full sm:w-48"
          />
        </div>
      </div>
      {/* Mobile Location Toggle */}
      <div className="sm:hidden">
        <Button
          variant={isLocationEnabled ? "default" : "outline"}
          size="sm"
          onClick={onLocationToggle}
          iconName="MapPin"
          iconPosition="left"
          iconSize={14}
          className="w-full"
        >
          {isLocationEnabled ? 'Showing Nearby Tours' : 'Show All Locations'}
        </Button>
      </div>
      {/* Quick Search Suggestions */}
      {searchQuery === '' && (
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-muted-foreground mr-2">Popular searches:</span>
          {[
            'Ancient Egypt',
            'Modern Art',
            'Natural History',
            'Renaissance',
            'Contemporary'
          ]?.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => onSearchChange(suggestion)}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors duration-museum"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchAndSort;