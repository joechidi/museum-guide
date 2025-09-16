import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ReviewsSection = ({ reviews, averageRating, totalReviews }) => {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [sortBy, setSortBy] = useState('recent');

  const displayedReviews = showAllReviews ? reviews : reviews?.slice(0, 3);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const renderStars = (rating) => {
    return [...Array(5)]?.map((_, i) => (
      <Icon
        key={i}
        name="Star"
        size={14}
        className={i < rating ? "text-warning fill-current" : "text-muted-foreground"}
      />
    ));
  };

  const ratingDistribution = [
    { stars: 5, count: 45, percentage: 65 },
    { stars: 4, count: 18, percentage: 26 },
    { stars: 3, count: 4, percentage: 6 },
    { stars: 2, count: 2, percentage: 3 },
    { stars: 1, count: 0, percentage: 0 }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-card-foreground">
          Reviews & Ratings
        </h2>
        <Button variant="outline" size="sm">
          Write Review
        </Button>
      </div>
      {/* Rating Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Overall Rating */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
            <span className="text-3xl font-bold text-card-foreground">{averageRating}</span>
            <div className="flex items-center space-x-1">
              {renderStars(Math.round(averageRating))}
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Based on {totalReviews} reviews
          </p>
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {ratingDistribution?.map((item) => (
            <div key={item?.stars} className="flex items-center space-x-3">
              <span className="text-sm font-medium w-6">{item?.stars}</span>
              <Icon name="Star" size={12} className="text-warning fill-current" />
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-warning rounded-full transition-all duration-300"
                  style={{ width: `${item?.percentage}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground w-8">{item?.count}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Sort Options */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-card-foreground">Recent Reviews</h3>
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e?.target?.value)}
          className="text-sm border border-border rounded-md px-3 py-1 bg-background"
        >
          <option value="recent">Most Recent</option>
          <option value="helpful">Most Helpful</option>
          <option value="rating">Highest Rating</option>
        </select>
      </div>
      {/* Reviews List */}
      <div className="space-y-6">
        {displayedReviews?.map((review) => (
          <div key={review?.id} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
            <div className="flex items-start space-x-4">
              {/* User Avatar */}
              <div className="flex-shrink-0">
                <Image
                  src={review?.userAvatar}
                  alt={review?.userName}
                  className="w-10 h-10 rounded-full object-cover"
                />
              </div>

              {/* Review Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-card-foreground">{review?.userName}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center space-x-1">
                        {renderStars(review?.rating)}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(review?.date)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Verified Badge */}
                  {review?.isVerified && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                      <Icon name="Shield" size={12} className="mr-1" />
                      Verified
                    </span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {review?.comment}
                </p>

                {/* Review Actions */}
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <Icon name="ThumbsUp" size={12} />
                    <span>Helpful ({review?.helpfulCount})</span>
                  </button>
                  <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    Reply
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Show More Button */}
      {reviews?.length > 3 && (
        <div className="mt-6 text-center">
          <Button
            variant="outline"
            onClick={() => setShowAllReviews(!showAllReviews)}
          >
            {showAllReviews ? 'Show Less' : `Show All ${reviews?.length} Reviews`}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;