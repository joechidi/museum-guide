import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const AudioPlayer = ({ 
  isVisible = false, 
  currentTrack = null, 
  playbackState = 'paused',
  onPlaybackControl = () => {},
  onClose = () => {} 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Mock audio data - in real app this would come from props
  const mockTrack = currentTrack || {
    title: "Ancient Egyptian Artifacts",
    exhibit: "Hall of Ancient Civilizations",
    duration: 180, // 3 minutes
    currentTime: 45 // 45 seconds
  };

  useEffect(() => {
    if (playbackState === 'playing') {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = prev + 1;
          setProgress((newTime / mockTrack?.duration) * 100);
          return newTime > mockTrack?.duration ? 0 : newTime;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [playbackState, mockTrack?.duration]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    onPlaybackControl(playbackState === 'playing' ? 'pause' : 'play');
  };

  const handleSkip = (direction) => {
    onPlaybackControl(direction === 'forward' ? 'skip-forward' : 'skip-backward');
  };

  const handleProgressClick = (e) => {
    const rect = e?.currentTarget?.getBoundingClientRect();
    const clickX = e?.clientX - rect?.left;
    const newProgress = (clickX / rect?.width) * 100;
    const newTime = (newProgress / 100) * mockTrack?.duration;
    setCurrentTime(Math.floor(newTime));
    setProgress(newProgress);
    onPlaybackControl('seek', newTime);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Desktop Audio Player */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50">
        <div className={`
          bg-card border border-border rounded-lg shadow-elevated backdrop-blur-sm
          transition-all duration-museum ease-museum
          ${isExpanded ? 'w-80' : 'w-64'}
        `}>
          {/* Compact Player */}
          <div className="flex items-center p-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePlayPause}
              className="mr-3 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Icon 
                name={playbackState === 'playing' ? 'Pause' : 'Play'} 
                size={16} 
              />
            </Button>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground truncate">
                {mockTrack?.title}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {mockTrack?.exhibit}
              </p>
            </div>

            <div className="flex items-center space-x-1 ml-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-8 h-8"
              >
                <Icon 
                  name={isExpanded ? 'ChevronDown' : 'ChevronUp'} 
                  size={14} 
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="w-8 h-8"
              >
                <Icon name="X" size={14} />
              </Button>
            </div>
          </div>

          {/* Expanded Controls */}
          {isExpanded && (
            <div className="px-4 pb-4 border-t border-border">
              <div className="flex items-center justify-between mb-3 mt-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleSkip('backward')}
                  className="w-8 h-8"
                >
                  <Icon name="SkipBack" size={14} />
                </Button>
                
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono text-muted-foreground">
                    {formatTime(currentTime)}
                  </span>
                  <div 
                    className="flex-1 h-2 bg-muted rounded-full cursor-pointer mx-3"
                    onClick={handleProgressClick}
                  >
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {formatTime(mockTrack?.duration)}
                  </span>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleSkip('forward')}
                  className="w-8 h-8"
                >
                  <Icon name="SkipForward" size={14} />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Mobile Audio Player */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-card border-t border-border backdrop-blur-sm">
          {/* Progress Bar */}
          <div 
            className="h-1 bg-muted cursor-pointer"
            onClick={handleProgressClick}
          >
            <div 
              className="h-full bg-primary transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Player Controls */}
          <div className="flex items-center p-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePlayPause}
              className="mr-4 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Icon 
                name={playbackState === 'playing' ? 'Pause' : 'Play'} 
                size={20} 
              />
            </Button>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground truncate">
                {mockTrack?.title}
              </p>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground truncate">
                  {mockTrack?.exhibit}
                </p>
                <span className="text-xs font-mono text-muted-foreground ml-2">
                  {formatTime(currentTime)} / {formatTime(mockTrack?.duration)}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2 ml-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSkip('backward')}
                className="w-10 h-10"
              >
                <Icon name="SkipBack" size={18} />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleSkip('forward')}
                className="w-10 h-10"
              >
                <Icon name="SkipForward" size={18} />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="w-10 h-10"
              >
                <Icon name="X" size={18} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AudioPlayer;