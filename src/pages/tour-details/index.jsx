import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import AudioPlayer from '../../components/ui/AudioPlayer';
import TourHero from './components/TourHero';
import TourDescription from './components/TourDescription';
import ExhibitList from './components/ExhibitList';
import TourInformation from './components/TourInformation';
import ReviewsSection from './components/ReviewsSection';
import RelatedTours from './components/RelatedTours';
import InteractiveMap from './components/InteractiveMap';

const TourDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tourId = searchParams?.get('id') || '1';
  
  const [isFavorited, setIsFavorited] = useState(false);
  const [audioPlayerVisible, setAudioPlayerVisible] = useState(false);
  const [playbackState, setPlaybackState] = useState('paused');

  // Mock tour data
  const mockTour = {
    id: tourId,
    title: "Ancient Civilizations: A Journey Through Time",
    museum: "Metropolitan Museum of Art",
    heroImage:<img src="C:\Users\CJ\Desktop\museumguide\img\ancient_civilizations.jpg" alt="Ancient Civilizations"></img>,
    difficulty: 2,
    rating: 4.8,
    reviewCount: 127,
    totalStops: 12,
    walkingDistance: "0.8 miles",
    totalListeners: "15.2k",
    downloadSize: "45 MB",
    requiresInternet: false,
    admissionRequired: true,
    languages: [
      { code: "en", name: "English" },
      { code: "es", name: "Spanish" },
      { code: "fr", name: "French" },
      { code: "de", name: "German" }
    ],
    shortDescription: "Explore the fascinating world of ancient civilizations through carefully curated artifacts and immersive storytelling. This comprehensive tour takes you through Egyptian, Greek, Roman, and Mesopotamian collections.",
    fullDescription: `Explore the fascinating world of ancient civilizations through carefully curated artifacts and immersive storytelling. This comprehensive tour takes you through Egyptian, Greek, Roman, and Mesopotamian collections.

Discover the secrets of pharaohs, the philosophy of ancient Greece, the engineering marvels of Rome, and the innovations of Mesopotamia. Each stop on this tour has been carefully selected to provide you with a comprehensive understanding of how these ancient cultures shaped our modern world.

Our expert narration brings these artifacts to life, sharing stories of daily life, religious beliefs, artistic achievements, and technological innovations that continue to influence us today. Perfect for history enthusiasts, students, and curious minds of all ages.`,
    highlights: [
      "Authentic Egyptian mummies and sarcophagi",
      "Greek sculptures and pottery from classical period",
      "Roman architectural elements and frescoes",
      "Mesopotamian cuneiform tablets and artifacts",
      "Interactive timeline of ancient civilizations",
      "Expert commentary from museum curators"
    ],
    learningObjectives: [
      "Understand the chronology of ancient civilizations",
      "Recognize artistic styles and cultural influences",
      "Learn about daily life in ancient times",
      "Discover technological and scientific achievements",
      "Explore religious and philosophical beliefs"
    ],
    accessibilityFeatures: [
      "Audio descriptions for visually impaired",
      "Wheelchair accessible route",
      "Large print materials available",
      "Sign language interpretation on request"
    ],
    requirements: [
      "Museum admission ticket required ($25 adults, $12 students)",
      "Comfortable walking shoes recommended",
      "Headphones provided or bring your own",
      "Photography allowed in most areas"
    ],
    bestTimeToVisit: "Weekday mornings (9-11 AM) for fewer crowds. Avoid weekends and school holidays for optimal experience.",
    museumAddress: "1000 Fifth Avenue, New York, NY 10028",
    museumPhone: "(212) 535-7710",
    museumWebsite: "https://www.metmuseum.org"
  };

  // Mock exhibits data
  const mockExhibits = [
    {
      id: "1",
      title: "Egyptian Mummy Collection",
      description: "Explore the fascinating process of mummification and discover the stories behind these ancient preserved remains.",
      thumbnail: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=200&h=200&fit=crop",
      duration: "12 min",
      tags: ["Ancient Egypt", "Mummies", "Religion"],
      floor: 1,
      section: "Egyptian Art"
    },
    {
      id: "2", 
      title: "Greek Marble Sculptures",
      description: "Marvel at the artistic mastery of ancient Greek sculptors and learn about their techniques and cultural significance.",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop",
      duration: "15 min",
      tags: ["Ancient Greece", "Sculpture", "Art"],
      floor: 1,
      section: "Greek & Roman Art"
    },
    {
      id: "3",
      title: "Roman Frescoes and Mosaics",
      description: "Discover the vibrant colors and intricate designs of Roman wall paintings and floor decorations.",
      thumbnail: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=200&h=200&fit=crop",
      duration: "10 min",
      tags: ["Ancient Rome", "Frescoes", "Mosaics"],
      floor: 1,
      section: "Greek & Roman Art"
    },
    {
      id: "4",
      title: "Mesopotamian Cuneiform Tablets",
      description: "Learn about one of the world\'s earliest writing systems and the stories these clay tablets tell.",
      thumbnail: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=200&h=200&fit=crop",
      duration: "8 min",
      tags: ["Mesopotamia", "Writing", "History"],
      floor: 2,
      section: "Ancient Near East"
    },
    {
      id: "5",
      title: "Egyptian Jewelry and Amulets",
      description: "Examine the exquisite craftsmanship of ancient Egyptian jewelry and their protective amulets.",
      thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop",
      duration: "9 min",
      tags: ["Ancient Egypt", "Jewelry", "Craftsmanship"],
      floor: 1,
      section: "Egyptian Art"
    },
    {
      id: "6",
      title: "Greek Pottery and Vases",
      description: "Discover the stories depicted on ancient Greek pottery and learn about their daily life and mythology.",
      thumbnail: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=200&h=200&fit=crop",
      duration: "11 min",
      tags: ["Ancient Greece", "Pottery", "Mythology"],
      floor: 1,
      section: "Greek & Roman Art"
    }
  ];

  // Mock reviews data
  const mockReviews = [
    {
      id: "1",
      userName: "Sarah Johnson",
      userAvatar: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5,
      date: "2024-01-10",
      comment: "Absolutely fantastic tour! The narration was engaging and informative. I learned so much about ancient civilizations that I never knew before. The audio quality was excellent and the route was well-planned.",
      helpfulCount: 12,
      isVerified: true
    },
    {
      id: "2",
      userName: "Michael Chen",
      userAvatar: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 4,
      date: "2024-01-08",
      comment: "Great tour with lots of interesting information. The exhibits were well-chosen and the explanations were clear. Only minor issue was that some areas were quite crowded, but that's not really the tour's fault.",
      helpfulCount: 8,
      isVerified: true
    },
    {
      id: "3",
      userName: "Emma Rodriguez",
      userAvatar: "https://randomuser.me/api/portraits/women/28.jpg",
      rating: 5,
      date: "2024-01-05",
      comment: "Perfect for history lovers! The tour brought the ancient world to life. I especially loved the Egyptian section. The accessibility features were also very helpful for my elderly mother.",
      helpfulCount: 15,
      isVerified: false
    },
    {
      id: "4",
      userName: "David Thompson",
      userAvatar: "https://randomuser.me/api/portraits/men/38.jpg",
      rating: 4,
      date: "2024-01-03",
      comment: "Informative and well-structured tour. The audio guide was easy to use and the content was engaging. Would recommend downloading offline version to avoid any connectivity issues.",
      helpfulCount: 6,
      isVerified: true
    }
  ];

  // Mock related tours data
  const mockRelatedTours = [
    {
      id: "2",
      title: "Renaissance Masterpieces",
      museum: "Metropolitan Museum of Art",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=200&fit=crop",
      duration: "1h 45min",
      rating: 4.7,
      stops: 8,
      listeners: "12.8k",
      difficulty: 1,
      languages: ["English", "Spanish", "Italian"]
    },
    {
      id: "3",
      title: "American Wing Highlights",
      museum: "Metropolitan Museum of Art",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
      duration: "2h 15min",
      rating: 4.6,
      stops: 10,
      listeners: "9.2k",
      difficulty: 2,
      languages: ["English", "Spanish"]
    },
    {
      id: "4",
      title: "Asian Art Collection",
      museum: "Metropolitan Museum of Art",
      image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=300&h=200&fit=crop",
      duration: "1h 30min",
      rating: 4.9,
      stops: 6,
      listeners: "7.5k",
      difficulty: 1,
      languages: ["English", "Chinese", "Japanese"]
    }
  ];

  useEffect(() => {
    // Check if tour is favorited (mock localStorage check)
    const favorites = JSON.parse(localStorage.getItem('favoriteTours') || '[]');
    setIsFavorited(favorites?.includes(tourId));
  }, [tourId]);

  const handleStartTour = () => {
    setAudioPlayerVisible(true);
    setPlaybackState('playing');
    // In real app, this would start the audio tour
  };

  const handleDownload = () => {
    // Mock download functionality
    alert('Tour download started! You will be notified when complete.');
  };

  const handleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteTours') || '[]');
    let updatedFavorites;
    
    if (isFavorited) {
      updatedFavorites = favorites?.filter(id => id !== tourId);
    } else {
      updatedFavorites = [...favorites, tourId];
    }
    
    localStorage.setItem('favoriteTours', JSON.stringify(updatedFavorites));
    setIsFavorited(!isFavorited);
  };

  const handlePlaybackControl = (action, value) => {
    switch (action) {
      case 'play': setPlaybackState('playing');
        break;
      case 'pause': setPlaybackState('paused');
        break;
      case 'skip-forward':
      case 'skip-backward':
        // Handle skip functionality
        break;
      case 'seek':
        // Handle seek functionality
        break;
      default:
        break;
    }
  };

  const handleTourSelect = (selectedTourId) => {
    navigate(`/tour-details?id=${selectedTourId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Tour Hero Section */}
        <TourHero
          tour={mockTour}
          onStartTour={handleStartTour}
          onDownload={handleDownload}
          onFavorite={handleFavorite}
          isFavorited={isFavorited}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <TourDescription tour={mockTour} />
            <ExhibitList exhibits={mockExhibits} />
            <InteractiveMap tour={mockTour} exhibits={mockExhibits} />
            <ReviewsSection
              reviews={mockReviews}
              averageRating={mockTour?.rating}
              totalReviews={mockTour?.reviewCount}
            />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            <TourInformation tour={mockTour} />
          </div>
        </div>

        {/* Related Tours Section */}
        <div className="mt-12">
          <RelatedTours
            tours={mockRelatedTours}
            onTourSelect={handleTourSelect}
          />
        </div>
      </main>
      {/* Audio Player */}
      <AudioPlayer
        isVisible={audioPlayerVisible}
        playbackState={playbackState}
        onPlaybackControl={handlePlaybackControl}
        onClose={() => setAudioPlayerVisible(false)}
      />
    </div>
  );
};

export default TourDetails;