import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const MapSearch = ({ 
  isOpen, 
  onClose, 
  onExhibitSelect, 
  exhibits = [] 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  useEffect(() => {
    if (searchQuery?.trim()) {
      const filtered = exhibits?.filter(exhibit =>
        exhibit?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        exhibit?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        exhibit?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      )?.slice(0, 8);
      setFilteredResults(filtered);
      setSelectedIndex(-1);
    } else {
      setFilteredResults([]);
    }
  }, [searchQuery, exhibits]);

  const handleKeyDown = (e) => {
    if (e?.key === 'ArrowDown') {
      e?.preventDefault();
      setSelectedIndex(prev => 
        prev < filteredResults?.length - 1 ? prev + 1 : prev
      );
    } else if (e?.key === 'ArrowUp') {
      e?.preventDefault();
      setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
    } else if (e?.key === 'Enter') {
      e?.preventDefault();
      if (selectedIndex >= 0 && filteredResults?.[selectedIndex]) {
        handleExhibitSelect(filteredResults?.[selectedIndex]);
      }
    } else if (e?.key === 'Escape') {
      onClose();
    }
  };

  const handleExhibitSelect = (exhibit) => {
    onExhibitSelect(exhibit);
    setSearchQuery('');
    setFilteredResults([]);
    onClose();
  };

  const getExhibitIcon = (category) => {
    const iconMap = {
      'ancient': 'Pyramid',
      'art': 'Palette',
      'science': 'Microscope',
      'history': 'Clock',
      'nature': 'Leaf',
      'technology': 'Cpu',
      'culture': 'Globe'
    };
    return iconMap?.[category] || 'MapPin';
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      {/* Search Modal */}
      <div className="fixed top-4 left-4 right-4 md:left-1/2 md:right-auto md:transform md:-translate-x-1/2 md:w-96 z-50">
        <div className="bg-popover border border-border rounded-lg shadow-elevated">
          {/* Search Input */}
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Icon 
                name="Search" 
                size={18} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
              />
              <input
                type="text"
                placeholder="Search exhibits, tours, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)}
                onKeyDown={handleKeyDown}
                className="w-full pl-10 pr-10 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                autoFocus
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="absolute right-1 top-1/2 transform -translate-y-1/2 w-8 h-8"
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>

          {/* Search Results */}
          {filteredResults?.length > 0 && (
            <div className="max-h-80 overflow-y-auto">
              {filteredResults?.map((exhibit, index) => (
                <button
                  key={exhibit?.id}
                  onClick={() => handleExhibitSelect(exhibit)}
                  className={`
                    w-full flex items-center space-x-3 p-3 text-left hover:bg-muted transition-colors
                    ${index === selectedIndex ? 'bg-muted' : ''}
                    ${index === filteredResults?.length - 1 ? '' : 'border-b border-border'}
                  `}
                >
                  <div className={`
                    w-10 h-10 rounded-lg flex items-center justify-center
                    ${exhibit?.status === 'completed' ? 'bg-success text-success-foreground' : 
                      exhibit?.status === 'current' ? 'bg-warning text-warning-foreground' : 
                      'bg-primary text-primary-foreground'}
                  `}>
                    <Icon name={getExhibitIcon(exhibit?.category)} size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-popover-foreground truncate">
                      {exhibit?.name}
                    </h4>
                    <p className="text-xs text-muted-foreground truncate">
                      {exhibit?.floor} • {exhibit?.category} • {exhibit?.duration} min
                    </p>
                  </div>
                  <Icon name="ArrowRight" size={16} className="text-muted-foreground" />
                </button>
              ))}
            </div>
          )}

          {/* No Results */}
          {searchQuery?.trim() && filteredResults?.length === 0 && (
            <div className="p-8 text-center">
              <Icon name="Search" size={32} className="mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                No exhibits found for "{searchQuery}"
              </p>
            </div>
          )}

          {/* Quick Suggestions */}
          {!searchQuery?.trim() && (
            <div className="p-4">
              <h4 className="text-xs font-medium text-muted-foreground mb-3">Quick Search</h4>
              <div className="flex flex-wrap gap-2">
                {['Ancient Egypt', 'Modern Art', 'Natural History', 'Science Lab']?.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setSearchQuery(suggestion)}
                    className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MapSearch;