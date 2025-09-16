import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import AudioPlayer from '../../components/ui/AudioPlayer';
import MapControls from './components/MapControls';
import ExhibitPin from './components/ExhibitPin';
import MapSearch from './components/MapSearch';
import NearbyExhibits from './components/NearbyExhibits';
import TourProgress from './components/TourProgress';
import QRScanner from './components/QRScanner';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const InteractiveMuseumMap = () => {
  // Map state
  const [currentFloor, setCurrentFloor] = useState('ground');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [mapCenter, setMapCenter] = useState({ x: 50, y: 50 });
  const [activeLayers, setActiveLayers] = useState(['exhibits', 'tours']);
  const [userLocation, setUserLocation] = useState({ x: 45, y: 55 });

  // UI state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isQRScannerOpen, setIsQRScannerOpen] = useState(false);
  const [selectedExhibit, setSelectedExhibit] = useState(null);
  const [isNearbyCollapsed, setIsNearbyCollapsed] = useState(false);

  // Audio state
  const [isAudioVisible, setIsAudioVisible] = useState(false);
  const [audioPlaybackState, setAudioPlaybackState] = useState('paused');
  const [currentAudioTrack, setCurrentAudioTrack] = useState(null);

  // Tour state
  const [currentTour, setCurrentTour] = useState(null);
  const [isTourActive, setIsTourActive] = useState(false);

  // Mock data
  const exhibits = [
    {
      id: 'ex-001',
      name: 'Ancient Egyptian Artifacts',
      description: 'Discover the mysteries of ancient Egypt through authentic artifacts including pottery, jewelry, and ceremonial objects dating back over 3000 years.',
      category: 'ancient',
      floor: 'Ground Floor',
      position: { x: 30, y: 40 },
      status: 'available',
      hasAudio: true,
      duration: 12,
      distance: 15,
      thumbnail: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=200&fit=crop'
    },
    {
      id: 'ex-002',
      name: 'Renaissance Masterpieces',
      description: 'Explore the artistic revolution of the Renaissance period featuring works by masters like Leonardo da Vinci, Michelangelo, and Raphael.',
      category: 'art',
      floor: 'First Floor',
      position: { x: 65, y: 25 },
      status: 'current',
      hasAudio: true,
      duration: 18,
      distance: 32,
      thumbnail: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=200&fit=crop'
    },
    {
      id: 'ex-003',
      name: 'Natural History Collection',
      description: 'Journey through millions of years of natural history with dinosaur fossils, mineral specimens, and interactive displays about evolution.',
      category: 'nature',
      floor: 'Ground Floor',
      position: { x: 75, y: 60 },
      status: 'completed',
      hasAudio: true,
      duration: 15,
      distance: 28,
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop'
    },
    {
      id: 'ex-004',
      name: 'Modern Science Lab',
      description: 'Interactive science exhibits showcasing cutting-edge technology, space exploration, and hands-on experiments for all ages.',
      category: 'science',
      floor: 'Second Floor',
      position: { x: 40, y: 70 },
      status: 'available',
      hasAudio: true,
      duration: 20,
      distance: 45,
      thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=300&h=200&fit=crop'
    },
    {
      id: 'ex-005',
      name: 'Cultural Heritage Gallery',
      description: 'Celebrate diverse cultures from around the world through traditional costumes, musical instruments, and ceremonial artifacts.',
      category: 'culture',
      floor: 'First Floor',
      position: { x: 20, y: 30 },
      status: 'available',
      hasAudio: true,
      duration: 14,
      distance: 38,
      thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop'
    },
    {
      id: 'ex-006',
      name: 'Technology Through Time',
      description: 'Trace the evolution of technology from ancient tools to modern computers and artificial intelligence innovations.',
      category: 'technology',
      floor: 'Second Floor',
      position: { x: 80, y: 35 },
      status: 'available',
      hasAudio: true,
      duration: 16,
      distance: 52,
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop'
    }
  ];

  const mockTour = {
    id: 'tour-001',
    name: 'Highlights Tour',
    completedStops: 2,
    totalStops: 6,
    estimatedTime: 45,
    nextStop: 'Renaissance Masterpieces'
  };

  // Get nearby exhibits based on user location
  const nearbyExhibits = exhibits?.filter(exhibit => exhibit?.floor?.toLowerCase()?.includes(currentFloor))?.map(exhibit => ({
      ...exhibit,
      distance: Math.floor(Math.random() * 50) + 10
    }))?.sort((a, b) => a?.distance - b?.distance)?.slice(0, 5);

  // Map controls handlers
  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
  };

  const handleResetLocation = () => {
    setMapCenter({ x: 50, y: 50 });
    setZoomLevel(1);
  };

  const handleToggleFloor = (floor) => {
    setCurrentFloor(floor);
  };

  const handleToggleLayer = (layer) => {
    setActiveLayers(prev => 
      prev?.includes(layer) 
        ? prev?.filter(l => l !== layer)
        : [...prev, layer]
    );
  };

  // Exhibit handlers
  const handleExhibitClick = (exhibit) => {
    setSelectedExhibit(exhibit);
    setMapCenter({ x: exhibit?.position?.x, y: exhibit?.position?.y });
  };

  const handleStartAudio = (exhibit) => {
    setCurrentAudioTrack({
      title: exhibit?.name,
      exhibit: exhibit?.floor,
      duration: exhibit?.duration * 60,
      currentTime: 0
    });
    setIsAudioVisible(true);
    setAudioPlaybackState('playing');
  };

  // Audio handlers
  const handleAudioControl = (action, value) => {
    switch (action) {
      case 'play': setAudioPlaybackState('playing');
        break;
      case 'pause': setAudioPlaybackState('paused');
        break;
      case 'skip-forward':
      case 'skip-backward':
        // Handle skip logic
        break;
      case 'seek':
        // Handle seek logic
        break;
      default:
        break;
    }
  };

  // Tour handlers
  const handleContinueTour = () => {
    setIsTourActive(true);
    // Navigate to next exhibit
    const nextExhibit = exhibits?.find(ex => ex?.name === mockTour?.nextStop);
    if (nextExhibit) {
      handleExhibitClick(nextExhibit);
    }
  };

  const handlePauseTour = () => {
    setIsTourActive(false);
  };

  const handleEndTour = () => {
    setCurrentTour(null);
    setIsTourActive(false);
  };

  // QR Scanner handlers
  const handleQRDetected = (exhibit) => {
    handleExhibitClick(exhibit);
    if (exhibit?.hasAudio) {
      handleStartAudio(exhibit);
    }
  };

  // Initialize tour
  useEffect(() => {
    setCurrentTour(mockTour);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="relative h-[calc(100vh-4rem)] overflow-hidden">
        {/* Map Container */}
        <div className="relative w-full h-full bg-muted">
          {/* Map Background */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 transition-transform duration-300"
            style={{ 
              transform: `scale(${zoomLevel}) translate(${(50 - mapCenter?.x) * 2}px, ${(50 - mapCenter?.y) * 2}px)` 
            }}
          >
            {/* Floor Plan Overlay */}
            <div className="absolute inset-0 opacity-20">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Room outlines */}
                <rect x="10" y="10" width="30" height="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <rect x="45" y="10" width="35" height="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <rect x="10" y="40" width="25" height="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <rect x="40" y="40" width="40" height="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <rect x="15" y="75" width="60" height="15" fill="none" stroke="currentColor" strokeWidth="0.5" />
                
                {/* Pathways */}
                <path d="M 25 35 L 25 40 M 62 35 L 62 40 M 35 55 L 40 55" stroke="currentColor" strokeWidth="0.3" />
              </svg>
            </div>

            {/* User Location */}
            <div 
              className="absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg z-20 animate-pulse"
              style={{ 
                left: `${userLocation?.x}%`, 
                top: `${userLocation?.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-30" />
            </div>

            {/* Exhibit Pins */}
            {exhibits?.filter(exhibit => 
                activeLayers?.includes('exhibits') && 
                exhibit?.floor?.toLowerCase()?.includes(currentFloor)
              )?.map(exhibit => (
                <ExhibitPin
                  key={exhibit?.id}
                  exhibit={exhibit}
                  position={exhibit?.position}
                  isActive={selectedExhibit?.id === exhibit?.id}
                  onExhibitClick={handleExhibitClick}
                  onStartAudio={handleStartAudio}
                />
              ))
            }

            {/* Tour Route */}
            {activeLayers?.includes('tours') && currentTour && (
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                <path
                  d="M 30 40 Q 50 30 65 25 Q 70 40 75 60 Q 60 65 40 70"
                  fill="none"
                  stroke="rgb(139, 75, 60)"
                  strokeWidth="0.3"
                  strokeDasharray="2,2"
                  className="animate-pulse"
                />
              </svg>
            )}
          </div>

          {/* Map Controls */}
          <MapControls
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onResetLocation={handleResetLocation}
            onToggleFloor={handleToggleFloor}
            currentFloor={currentFloor}
            onToggleLayer={handleToggleLayer}
            activeLayers={activeLayers}
          />

          {/* Search and QR Scanner */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 flex items-center space-x-2">
            <Button
              variant="default"
              onClick={() => setIsSearchOpen(true)}
              className="shadow-elevated"
            >
              <Icon name="Search" size={16} className="mr-2" />
              Search Exhibits
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsQRScannerOpen(true)}
              className="shadow-elevated"
              title="Scan QR Code"
            >
              <Icon name="QrCode" size={16} />
            </Button>
          </div>

          {/* Nearby Exhibits */}
          <NearbyExhibits
            exhibits={nearbyExhibits}
            onExhibitClick={handleExhibitClick}
            onStartAudio={handleStartAudio}
            isCollapsed={isNearbyCollapsed}
            onToggleCollapse={() => setIsNearbyCollapsed(!isNearbyCollapsed)}
          />

          {/* Tour Progress */}
          <TourProgress
            currentTour={currentTour}
            onContinueTour={handleContinueTour}
            onPauseTour={handlePauseTour}
            onEndTour={handleEndTour}
            isVisible={!!currentTour}
          />
        </div>

        {/* Search Modal */}
        <MapSearch
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onExhibitSelect={handleExhibitClick}
          exhibits={exhibits}
        />

        {/* QR Scanner */}
        <QRScanner
          isOpen={isQRScannerOpen}
          onClose={() => setIsQRScannerOpen(false)}
          onQRDetected={handleQRDetected}
        />

        {/* Audio Player */}
        <AudioPlayer
          isVisible={isAudioVisible}
          currentTrack={currentAudioTrack}
          playbackState={audioPlaybackState}
          onPlaybackControl={handleAudioControl}
          onClose={() => setIsAudioVisible(false)}
        />
      </main>
    </div>
  );
};

export default InteractiveMuseumMap;