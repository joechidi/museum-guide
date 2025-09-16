import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import AudioPlayer from '../../components/ui/AudioPlayer';
import TourCard from './components/TourCard';
import FilterPanel from './components/FilterPanel';
import FeaturedTours from './components/FeaturedTours';
import SearchAndSort from './components/SearchAndSort';
import LocationSuggestions from './components/LocationSuggestions';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TourDiscovery = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isLocationEnabled, setIsLocationEnabled] = useState(false);
  const [audioPlayerVisible, setAudioPlayerVisible] = useState(false);
  const [audioPlaybackState, setAudioPlaybackState] = useState('paused');

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [filters, setFilters] = useState({
    museum: 'all',
    categories: [],
    language: 'all',
    difficulty: 'all',
    duration: [0, 180],
    accessibility: [],
    nearbyOnly: false
  });

  // Mock data for tours
  const mockTours = [
    {
      id: 1,
      title: "Ancient Egyptian Treasures",
      museum: "Metropolitan Museum of Art",
      description: "Explore the fascinating world of ancient Egypt through artifacts, mummies, and hieroglyphics that tell stories of pharaohs and daily life.",
      image:<img src="C:\Users\CJ\Desktop\museumguide\img\ancient_civilizations.jpg" alt="Ancient Egyptian Treasures"></img>,
      duration: "45 min",
      languages: ["English", "Spanish", "French"],
      difficulty: "Easy",
      rating: 4.8,
      reviewCount: 324,
      isFavorited: false,
      isDownloaded: true,
      features: ["Audio Description", "Interactive Map", "Quiz"],
      highlights: ["King Tut\'s Mask", "Mummy Collection", "Hieroglyphic Decoder"]
    },
    {
      id: 2,
      title: "Modern Art Revolution",
      museum: "Museum of Modern Art",
      description: "Journey through the revolutionary movements that shaped modern art, from Impressionism to Abstract Expressionism.",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop",
      duration: "60 min",
      languages: ["English", "German", "Italian"],
      difficulty: "Medium",
      rating: 4.9,
      reviewCount: 567,
      isFavorited: true,
      isDownloaded: false,
      features: ["Sign Language", "Large Text", "Interactive Timeline"],
      highlights: ["Van Gogh\'s Starry Night", "Picasso\'s Cubism", "Pollock\'s Action Painting"]
    },
    {
      id: 3,
      title: "Dinosaurs and Prehistoric Life",
      museum: "Natural History Museum",
      description: "Step back millions of years to discover the giants that once ruled our planet and learn about evolution and extinction.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      duration: "75 min",
      languages: ["English", "Chinese", "Japanese"],
      difficulty: "Easy",
      rating: 4.7,
      reviewCount: 892,
      isFavorited: false,
      isDownloaded: false,
      features: ["Kid-Friendly", "3D Models", "Fossil Handling"],
      highlights: ["T-Rex Skeleton", "Fossil Discovery Lab", "Evolution Timeline"]
    },
    {
      id: 4,
      title: "Renaissance Masters",
      museum: "Guggenheim Museum",
      description: "Experience the artistic genius of Leonardo da Vinci, Michelangelo, and other Renaissance masters who changed art forever.",
      image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=800&h=600&fit=crop",
      duration: "90 min",
      languages: ["English", "Italian", "French"],
      difficulty: "Hard",
      rating: 4.6,
      reviewCount: 445,
      isFavorited: true,
      isDownloaded: true,
      features: ["Expert Commentary", "Historical Context", "Art Techniques"],
      highlights: ["Da Vinci\'s Techniques", "Sistine Chapel Replica", "Sculpture Garden"]
    },
    {
      id: 5,
      title: "Contemporary Photography",
      museum: "Whitney Museum",
      description: "Discover how photography evolved from documentation to fine art through the works of contemporary masters.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      duration: "50 min",
      languages: ["English", "Spanish"],
      difficulty: "Medium",
      rating: 4.5,
      reviewCount: 234,
      isFavorited: false,
      isDownloaded: false,
      features: ["Behind the Scenes", "Technique Analysis", "Artist Interviews"],
      highlights: ["Street Photography", "Portrait Masters", "Digital Revolution"]
    },
    {
      id: 6,
      title: "Ancient Greek Civilization",
      museum: "Brooklyn Museum",
      description: "Explore the birthplace of democracy, philosophy, and theater through artifacts from ancient Greece.",
      image: "https://images.unsplash.com/photo-1555424221-d2c1b3b9c8b5?w=800&h=600&fit=crop",
      duration: "65 min",
      languages: ["English", "Greek", "German"],
      difficulty: "Medium",
      rating: 4.4,
      reviewCount: 178,
      isFavorited: false,
      isDownloaded: false,
      features: ["Historical Timeline", "3D Reconstructions", "Philosophy Corner"],
      highlights: ["Parthenon Model", "Olympic Games", "Greek Theater"]
    }
  ];

  // Mock featured tours
  const featuredTours = mockTours?.slice(0, 3);

  // Mock nearby museums
  const nearbyMuseums = [
    {
      id: 1,
      name: "Metropolitan Museum",
      address: "1000 5th Ave, New York",
      distance: "0.3 mi",
      walkTime: "6 min",
      tourCount: 24,
      image:<img src="../../../../img/pintura-tumba-nefertari.jpg" alt="Metropolitan Museum"></img>
    },
    {
      id: 2,
      name: "MoMA",
      address: "11 W 53rd St, New York",
      distance: "0.7 mi",
      walkTime: "14 min",
      tourCount: 18,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Guggenheim",
      address: "1071 5th Ave, New York",
      distance: "1.2 mi",
      walkTime: "24 min",
      tourCount: 12,
      image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400&h=300&fit=crop"
    }
  ];

  // Get search query from URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchParam = urlParams?.get('search');
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [location?.search]);

  // Filter tours based on current filters and search
  const filteredTours = mockTours?.filter(tour => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery?.toLowerCase();
      const matchesSearch = 
        tour?.title?.toLowerCase()?.includes(query) ||
        tour?.museum?.toLowerCase()?.includes(query) ||
        tour?.description?.toLowerCase()?.includes(query) ||
        tour?.features?.some(feature => feature?.toLowerCase()?.includes(query));
      if (!matchesSearch) return false;
    }

    // Museum filter
    if (filters?.museum !== 'all') {
      const museumMap = {
        'met': 'Metropolitan Museum of Art',
        'moma': 'Museum of Modern Art',
        'guggenheim': 'Guggenheim Museum',
        'whitney': 'Whitney Museum',
        'brooklyn': 'Brooklyn Museum',
        'natural-history': 'Natural History Museum'
      };
      if (tour?.museum !== museumMap?.[filters?.museum]) return false;
    }

    // Category filter (simplified - in real app would have proper categorization)
    if (filters?.categories?.length > 0) {
      const tourCategories = {
        1: ['history', 'ancient'],
        2: ['art', 'contemporary'],
        3: ['science', 'history'],
        4: ['art', 'history'],
        5: ['art', 'contemporary'],
        6: ['history', 'ancient']
      };
      const hasMatchingCategory = filters?.categories?.some(cat => 
        tourCategories?.[tour?.id]?.includes(cat)
      );
      if (!hasMatchingCategory) return false;
    }

    // Language filter
    if (filters?.language !== 'all') {
      const langMap = {
        'en': 'English',
        'es': 'Spanish',
        'fr': 'French',
        'de': 'German',
        'it': 'Italian',
        'zh': 'Chinese',
        'ja': 'Japanese'
      };
      if (!tour?.languages?.includes(langMap?.[filters?.language])) return false;
    }

    // Difficulty filter
    if (filters?.difficulty !== 'all') {
      const difficultyMap = {
        'easy': 'Easy',
        'medium': 'Medium',
        'hard': 'Hard'
      };
      if (tour?.difficulty !== difficultyMap?.[filters?.difficulty]) return false;
    }

    // Duration filter
    const tourDuration = parseInt(tour?.duration);
    if (tourDuration < filters?.duration?.[0] || tourDuration > filters?.duration?.[1]) {
      return false;
    }

    return true;
  });

  // Sort tours
  const sortedTours = [...filteredTours]?.sort((a, b) => {
    switch (sortBy) {
      case 'popularity':
        return b?.reviewCount - a?.reviewCount;
      case 'rating':
        return b?.rating - a?.rating;
      case 'duration-asc':
        return parseInt(a?.duration) - parseInt(b?.duration);
      case 'duration-desc':
        return parseInt(b?.duration) - parseInt(a?.duration);
      case 'newest':
        return b?.id - a?.id;
      case 'alphabetical':
        return a?.title?.localeCompare(b?.title);
      default:
        return 0;
    }
  });

  // Event handlers
  const handleFavorite = (tourId) => {
    console.log('Toggle favorite for tour:', tourId);
  };

  const handleDownload = (tourId) => {
    console.log('Download tour for offline:', tourId);
  };

  const handleStartTour = (tourId) => {
    console.log('Start tour:', tourId);
    setAudioPlayerVisible(true);
    setAudioPlaybackState('playing');
    navigate('/interactive-museum-map', { state: { tourId, startTour: true } });
  };

  const handleViewDetails = (tourId) => {
    navigate('/tour-details', { state: { tourId } });
  };

  const handleSelectMuseum = (museumId) => {
    console.log('Select museum:', museumId);
    setFilters(prev => ({ ...prev, museum: museumId }));
  };

  const handleViewAllNearby = () => {
    setIsLocationEnabled(true);
    setFilters(prev => ({ ...prev, nearbyOnly: true }));
  };

  const handleLocationToggle = () => {
    setIsLocationEnabled(!isLocationEnabled);
    setFilters(prev => ({ ...prev, nearbyOnly: !isLocationEnabled }));
  };

  const handleAudioControl = (action, value) => {
    switch (action) {
      case 'play': setAudioPlaybackState('playing');
        break;
      case 'pause': setAudioPlaybackState('paused');
        break;
      case 'skip-forward':
      case 'skip-backward': case'seek': console.log('Audio control:', action, value);
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Page Header */}
        <div className="text-center space-y-4">
          <h1 className="font-heading font-bold text-4xl lg:text-5xl text-foreground">
            Discover Museum Tours
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore world-class museums with immersive audio guides and interactive experiences. 
            Find your perfect cultural journey.
          </p>
        </div>

        {/* Search and Sort */}
        <SearchAndSort
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultsCount={sortedTours?.length}
          onLocationToggle={handleLocationToggle}
          isLocationEnabled={isLocationEnabled}
        />

        {/* Featured Tours */}
        {searchQuery === '' && (
          <FeaturedTours
            tours={featuredTours}
            onStartTour={handleStartTour}
            onViewDetails={handleViewDetails}
          />
        )}

        {/* Location Suggestions */}
        {isLocationEnabled && searchQuery === '' && (
          <LocationSuggestions
            suggestions={nearbyMuseums}
            onSelectMuseum={handleSelectMuseum}
            onViewAllNearby={handleViewAllNearby}
          />
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filter Panel */}
          <div className="lg:col-span-1">
            <FilterPanel
              filters={filters}
              onFiltersChange={setFilters}
              isVisible={isFilterVisible}
              onToggle={() => setIsFilterVisible(!isFilterVisible)}
            />
          </div>

          {/* Tours Grid */}
          <div className="lg:col-span-3">
            {sortedTours?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedTours?.map((tour) => (
                  <TourCard
                    key={tour?.id}
                    tour={tour}
                    onFavorite={handleFavorite}
                    onDownload={handleDownload}
                    onStartTour={handleStartTour}
                  />
                ))}
              </div>
            ) : (
              /* No Results */
              (<div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
                  <Icon name="Search" size={32} className="text-muted-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                  No tours found
                </h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  {searchQuery 
                    ? `No tours match your search for "${searchQuery}". Try adjusting your filters or search terms.`
                    : 'No tours match your current filters. Try adjusting your criteria.'
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('');
                      setFilters({
                        museum: 'all',
                        categories: [],
                        language: 'all',
                        difficulty: 'all',
                        duration: [0, 180],
                        accessibility: [],
                        nearbyOnly: false
                      });
                    }}
                  >
                    Clear All Filters
                  </Button>
                  <Button
                    variant="default"
                    onClick={() => navigate('/interactive-museum-map')}
                    iconName="Map"
                    iconPosition="left"
                  >
                    Browse Map
                  </Button>
                </div>
              </div>)
            )}
          </div>
        </div>

        {/* Load More Button */}
        {sortedTours?.length > 0 && sortedTours?.length >= 12 && (
          <div className="text-center pt-8">
            <Button
              variant="outline"
              size="lg"
              iconName="ChevronDown"
              iconPosition="right"
            >
              Load More Tours
            </Button>
          </div>
        )}
      </main>
      {/* Audio Player */}
      <AudioPlayer
        isVisible={audioPlayerVisible}
        playbackState={audioPlaybackState}
        onPlaybackControl={handleAudioControl}
        onClose={() => setAudioPlayerVisible(false)}
      />
    </div>
  );
};

export default TourDiscovery;