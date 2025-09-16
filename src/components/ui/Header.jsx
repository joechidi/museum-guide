import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const navigationItems = [
    { 
      label: "Discover", 
      path: "/tour-discovery", 
      icon: "Search", 
      tooltip: "Find tours and exhibits" 
    },
    { 
      label: "Tour Info", 
      path: "/tour-details", 
      icon: "Info", 
      tooltip: "Tour details and planning" 
    },
    { 
      label: "Navigate", 
      path: "/interactive-museum-map", 
      icon: "Map", 
      tooltip: "Museum navigation and exhibits" 
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      navigate(`/tour-discovery?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchExpanded(false);
    }
  };

  const isActiveTab = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="flex h-16 items-center px-4 lg:px-6">
        {/* Logo */}
        <div className="flex items-center space-x-2 mr-8">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="MapPin" size={20} color="white" />
          </div>
          <span className="font-heading font-semibold text-xl text-foreground">
            MuseumGuide
          </span>
        </div>

        {/* Primary Navigation */}
        <nav className="hidden md:flex items-center space-x-1 flex-1">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-museum ease-museum
                ${isActiveTab(item?.path) 
                  ? 'bg-primary text-primary-foreground shadow-soft' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
              title={item?.tooltip}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
            </button>
          ))}
        </nav>

        {/* Search */}
        <div className="hidden md:flex items-center mx-4">
          {isSearchExpanded ? (
            <form onSubmit={handleSearch} className="flex items-center">
              <Input
                type="search"
                placeholder="Search tours and exhibits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)}
                className="w-64"
                autoFocus
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchExpanded(false)}
                className="ml-2"
              >
                <Icon name="X" size={16} />
              </Button>
            </form>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchExpanded(true)}
              title="Search tours and exhibits"
            >
              <Icon name="Search" size={16} />
            </Button>
          )}
        </div>

        {/* User Account */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="rounded-full"
          >
            <Icon name="User" size={16} />
          </Button>
          
          {isUserMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevated z-50">
              <div className="py-1">
                <button className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted">
                  <Icon name="User" size={16} className="mr-2" />
                  Profile
                </button>
                <button className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted">
                  <Icon name="Heart" size={16} className="mr-2" />
                  Favorites
                </button>
                <button className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted">
                  <Icon name="Download" size={16} className="mr-2" />
                  Downloads
                </button>
                <div className="border-t border-border my-1"></div>
                <button className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted">
                  <Icon name="Settings" size={16} className="mr-2" />
                  Settings
                </button>
                <button className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted">
                  <Icon name="LogOut" size={16} className="mr-2" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden ml-2"
          onClick={() => setIsSearchExpanded(!isSearchExpanded)}
        >
          <Icon name="Menu" size={16} />
        </Button>
      </div>
      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-border">
        <nav className="flex">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`
                flex-1 flex flex-col items-center py-3 text-xs font-medium transition-all duration-museum ease-museum
                ${isActiveTab(item?.path) 
                  ? 'text-primary bg-primary/5' :'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Icon name={item?.icon} size={20} className="mb-1" />
              <span>{item?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {/* Mobile Search Overlay */}
      {isSearchExpanded && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border p-4 z-40">
          <form onSubmit={handleSearch} className="flex items-center space-x-2">
            <Input
              type="search"
              placeholder="Search tours and exhibits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="flex-1"
              autoFocus
            />
            <Button type="submit" size="icon">
              <Icon name="Search" size={16} />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchExpanded(false)}
            >
              <Icon name="X" size={16} />
            </Button>
          </form>
        </div>
      )}
      {/* Overlay for closing user menu */}
      {isUserMenuOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsUserMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;