import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFiltersChange, isVisible, onToggle }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const museums = [
    { value: 'all', label: 'All Museums' },
    { value: 'met', label: 'Metropolitan Museum of Art' },
    { value: 'moma', label: 'Museum of Modern Art' },
    { value: 'guggenheim', label: 'Guggenheim Museum' },
    { value: 'whitney', label: 'Whitney Museum' },
    { value: 'brooklyn', label: 'Brooklyn Museum' },
    { value: 'natural-history', label: 'Natural History Museum' }
  ];

  const categories = [
    { id: 'art', label: 'Art & Paintings', count: 45 },
    { id: 'history', label: 'History & Culture', count: 32 },
    { id: 'science', label: 'Science & Technology', count: 28 },
    { id: 'archaeology', label: 'Archaeology', count: 19 },
    { id: 'contemporary', label: 'Contemporary', count: 24 },
    { id: 'ancient', label: 'Ancient Civilizations', count: 16 }
  ];

  const languages = [
    { value: 'all', label: 'All Languages' },
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'it', label: 'Italian' },
    { value: 'zh', label: 'Chinese' },
    { value: 'ja', label: 'Japanese' }
  ];

  const difficulties = [
    { value: 'all', label: 'All Levels' },
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleCategoryToggle = (categoryId) => {
    const updatedCategories = localFilters?.categories?.includes(categoryId)
      ? localFilters?.categories?.filter(id => id !== categoryId)
      : [...localFilters?.categories, categoryId];
    handleFilterChange('categories', updatedCategories);
  };

  const handleAccessibilityToggle = (feature) => {
    const updatedFeatures = localFilters?.accessibility?.includes(feature)
      ? localFilters?.accessibility?.filter(f => f !== feature)
      : [...localFilters?.accessibility, feature];
    handleFilterChange('accessibility', updatedFeatures);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      museum: 'all',
      categories: [],
      language: 'all',
      difficulty: 'all',
      duration: [0, 180],
      accessibility: [],
      nearbyOnly: false
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (localFilters?.museum !== 'all') count++;
    if (localFilters?.categories?.length > 0) count++;
    if (localFilters?.language !== 'all') count++;
    if (localFilters?.difficulty !== 'all') count++;
    if (localFilters?.duration?.[0] > 0 || localFilters?.duration?.[1] < 180) count++;
    if (localFilters?.accessibility?.length > 0) count++;
    if (localFilters?.nearbyOnly) count++;
    return count;
  };

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="md:hidden mb-4">
        <Button
          variant="outline"
          onClick={onToggle}
          className="w-full justify-between"
          iconName="Filter"
          iconPosition="left"
        >
          Filters {getActiveFilterCount() > 0 && `(${getActiveFilterCount()})`}
          <Icon name={isVisible ? "ChevronUp" : "ChevronDown"} size={16} />
        </Button>
      </div>
      {/* Filter Panel */}
      <div className={`
        bg-card border border-border rounded-lg p-6 space-y-6
        ${isVisible ? 'block' : 'hidden md:block'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-semibold text-lg text-card-foreground">
            Filters
          </h3>
          {getActiveFilterCount() > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-primary hover:text-primary/80"
            >
              Clear All
            </Button>
          )}
        </div>

        {/* Museum Selection */}
        <div className="space-y-3">
          <Select
            label="Museum"
            options={museums}
            value={localFilters?.museum}
            onChange={(value) => handleFilterChange('museum', value)}
            className="w-full"
          />
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <h4 className="font-medium text-card-foreground">Categories</h4>
          <div className="grid grid-cols-1 gap-2">
            {categories?.map((category) => (
              <div key={category?.id} className="flex items-center justify-between">
                <Checkbox
                  label={category?.label}
                  checked={localFilters?.categories?.includes(category?.id)}
                  onChange={() => handleCategoryToggle(category?.id)}
                />
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {category?.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Language & Difficulty */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Language"
            options={languages}
            value={localFilters?.language}
            onChange={(value) => handleFilterChange('language', value)}
          />
          <Select
            label="Difficulty"
            options={difficulties}
            value={localFilters?.difficulty}
            onChange={(value) => handleFilterChange('difficulty', value)}
          />
        </div>

        {/* Duration Range */}
        <div className="space-y-3">
          <h4 className="font-medium text-card-foreground">Duration (minutes)</h4>
          <div className="px-2">
            <input
              type="range"
              min="0"
              max="180"
              value={localFilters?.duration?.[1]}
              onChange={(e) => handleFilterChange('duration', [0, parseInt(e?.target?.value)])}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>0 min</span>
              <span className="font-medium text-primary">{localFilters?.duration?.[1]} min</span>
              <span>180 min</span>
            </div>
          </div>
        </div>

        {/* Accessibility Features */}
        <div className="space-y-3">
          <h4 className="font-medium text-card-foreground">Accessibility</h4>
          <div className="space-y-2">
            {[
              { id: 'audio-description', label: 'Audio Description' },
              { id: 'sign-language', label: 'Sign Language' },
              { id: 'large-text', label: 'Large Text Support' },
              { id: 'wheelchair', label: 'Wheelchair Accessible' }
            ]?.map((feature) => (
              <Checkbox
                key={feature?.id}
                label={feature?.label}
                checked={localFilters?.accessibility?.includes(feature?.id)}
                onChange={() => handleAccessibilityToggle(feature?.id)}
              />
            ))}
          </div>
        </div>

        {/* Location Filter */}
        <div className="space-y-3">
          <Checkbox
            label="Show nearby museums only"
            description="Based on your current location"
            checked={localFilters?.nearbyOnly}
            onChange={(e) => handleFilterChange('nearbyOnly', e?.target?.checked)}
          />
        </div>

        {/* Mobile Apply Button */}
        <div className="md:hidden pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={onToggle}
            className="w-full"
          >
            Apply Filters ({getActiveFilterCount()})
          </Button>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;