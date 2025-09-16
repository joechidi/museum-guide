import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QRScanner = ({ 
  isOpen, 
  onClose, 
  onQRDetected 
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => stopCamera();
  }, [isOpen]);

  const startCamera = async () => {
    try {
      setError(null);
      setIsScanning(true);
      
      const stream = await navigator.mediaDevices?.getUserMedia({
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      streamRef.current = stream;
      if (videoRef?.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError('Camera access denied or not available');
      setIsScanning(false);
    }
  };

  const stopCamera = () => {
    if (streamRef?.current) {
      streamRef?.current?.getTracks()?.forEach(track => track?.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  const handleManualInput = () => {
    const code = prompt('Enter exhibit code manually:');
    if (code) {
      // Mock QR code detection
      const mockExhibit = {
        id: code,
        name: `Exhibit ${code}`,
        description: 'Exhibit accessed via QR code',
        category: 'scanned',
        hasAudio: true
      };
      onQRDetected(mockExhibit);
      onClose();
    }
  };

  // Mock QR detection after 3 seconds for demo
  useEffect(() => {
    if (isScanning) {
      const timer = setTimeout(() => {
        const mockExhibit = {
          id: 'qr-001',
          name: 'Ancient Egyptian Sarcophagus',
          description: 'A beautifully preserved sarcophagus from the New Kingdom period',
          category: 'ancient',
          hasAudio: true,
          duration: 8
        };
        onQRDetected(mockExhibit);
        onClose();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isScanning, onQRDetected, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/80 z-50" />

      {/* Scanner Modal */}
      <div className="fixed inset-4 md:inset-8 z-50 flex items-center justify-center">
        <div className="bg-card border border-border rounded-lg shadow-elevated w-full max-w-md">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="font-medium text-card-foreground">Scan QR Code</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="w-8 h-8"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>

          {/* Scanner Area */}
          <div className="p-4">
            <div className="relative aspect-square bg-black rounded-lg overflow-hidden mb-4">
              {isScanning && !error ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Scanning Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 border-2 border-primary rounded-lg relative">
                      <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg" />
                      <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg" />
                      <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg" />
                      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg" />
                      
                      {/* Scanning Line */}
                      <div className="absolute inset-x-0 top-1/2 h-0.5 bg-primary animate-pulse" />
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center p-6">
                  <Icon 
                    name={error ? "AlertCircle" : "QrCode"} 
                    size={48} 
                    className={error ? "text-error" : "text-muted-foreground"} 
                  />
                  <p className="text-sm text-muted-foreground mt-2">
                    {error || "Position QR code within the frame"}
                  </p>
                  {error && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={startCamera}
                      className="mt-3"
                    >
                      Try Again
                    </Button>
                  )}
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="text-center mb-4">
              <p className="text-sm text-muted-foreground">
                Point your camera at the QR code on the exhibit placard
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col space-y-2">
              <Button
                variant="outline"
                onClick={handleManualInput}
                className="w-full"
              >
                <Icon name="Type" size={16} className="mr-2" />
                Enter Code Manually
              </Button>
              
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Icon name="Info" size={14} />
                <span>Look for QR codes on exhibit placards and information boards</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QRScanner;