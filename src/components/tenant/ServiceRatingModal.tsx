import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { supabase } from '@/integrations/supabase/client';
import { 
  Star, 
  ThumbsUp, 
  Clock, 
  User, 
  MessageSquare,
  CheckCircle 
} from 'lucide-react';
import { toast } from 'sonner';

interface ServiceRatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  maintenanceRequestId: string;
  vendorCompanyName: string;
  technicianName: string;
  technicianPhotoUrl?: string;
  serviceTitle: string;
}

interface RatingCategory {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  rating: number;
}

const ServiceRatingModal: React.FC<ServiceRatingModalProps> = ({
  isOpen,
  onClose,
  maintenanceRequestId,
  vendorCompanyName,
  technicianName,
  technicianPhotoUrl,
  serviceTitle
}) => {
  const [overallRating, setOverallRating] = useState(0);
  const [categories, setCategories] = useState<RatingCategory[]>([
    { key: 'quality', label: 'Work Quality', icon: CheckCircle, rating: 0 },
    { key: 'timeliness', label: 'Timeliness', icon: Clock, rating: 0 },
    { key: 'communication', label: 'Communication', icon: MessageSquare, rating: 0 },
    { key: 'professionalism', label: 'Professionalism', icon: User, rating: 0 }
  ]);
  const [feedback, setFeedback] = useState('');
  const [wouldRecommend, setWouldRecommend] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleStarClick = (rating: number, categoryKey?: string) => {
    if (categoryKey) {
      setCategories(prev => 
        prev.map(cat => 
          cat.key === categoryKey ? { ...cat, rating } : cat
        )
      );
    } else {
      setOverallRating(rating);
    }
  };

  const renderStars = (currentRating: number, onStarClick: (rating: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => onStarClick(i + 1)}
        className="transition-colors hover:scale-110 transform"
      >
        <Star 
          className={`h-6 w-6 ${
            i < currentRating 
              ? 'text-yellow-400 fill-yellow-400' 
              : 'text-gray-300 hover:text-yellow-200'
          }`} 
        />
      </button>
    ));
  };

  const handleSubmit = async () => {
    if (overallRating === 0) {
      toast.error('Please provide an overall rating');
      return;
    }

    setSubmitting(true);

    try {
      // Submit rating to database
      const { error: ratingError } = await supabase
        .from('customer_ratings')
        .insert({
          maintenance_request_id: maintenanceRequestId,
          overall_rating: overallRating,
          quality_rating: categories.find(c => c.key === 'quality')?.rating || 0,
          timeliness_rating: categories.find(c => c.key === 'timeliness')?.rating || 0,
          communication_rating: categories.find(c => c.key === 'communication')?.rating || 0,
          professionalism_rating: categories.find(c => c.key === 'professionalism')?.rating || 0,
          would_request_again: wouldRecommend,
          comments: feedback.trim() || null,
          customer_id: (await supabase.auth.getUser()).data.user?.id
        });

      if (ratingError) throw ratingError;

      // Note: Only storing in customer_ratings table for now

      toast.success('Thank you for your feedback!');
      onClose();
      
    } catch (error) {
      console.error('Error submitting rating:', error);
      toast.error('Failed to submit rating. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const isFormValid = overallRating > 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Rate Your Service</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Service & Technician Info */}
          <div className="text-center space-y-3">
            <Avatar className="h-16 w-16 mx-auto">
              <AvatarImage src={technicianPhotoUrl} alt={technicianName} />
              <AvatarFallback>
                <User className="h-8 w-8" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{technicianName}</h3>
              <p className="text-sm text-muted-foreground">{vendorCompanyName}</p>
              <p className="text-xs text-muted-foreground mt-1">{serviceTitle}</p>
            </div>
          </div>

          {/* Overall Rating */}
          <div className="text-center space-y-3">
            <h3 className="font-medium">Overall Experience</h3>
            <div className="flex justify-center gap-2">
              {renderStars(overallRating, (rating) => handleStarClick(rating))}
            </div>
            {overallRating > 0 && (
              <p className="text-sm text-muted-foreground">
                {overallRating === 5 ? 'Excellent!' : 
                 overallRating === 4 ? 'Very Good' :
                 overallRating === 3 ? 'Good' :
                 overallRating === 2 ? 'Fair' : 'Poor'}
              </p>
            )}
          </div>

          {/* Category Ratings */}
          <div className="space-y-4">
            <h3 className="font-medium text-center">Rate Each Aspect</h3>
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <div key={category.key} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <IconComponent className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{category.label}</span>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleStarClick(i + 1, category.key)}
                        className="transition-colors"
                      >
                        <Star 
                          className={`h-4 w-4 ${
                            i < category.rating 
                              ? 'text-yellow-400 fill-yellow-400' 
                              : 'text-gray-300 hover:text-yellow-200'
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recommendation */}
          <div className="text-center space-y-3">
            <h3 className="font-medium">Would you request this technician again?</h3>
            <div className="flex justify-center gap-3">
              <Button
                variant={wouldRecommend === true ? "default" : "outline"}
                size="sm"
                onClick={() => setWouldRecommend(true)}
              >
                <ThumbsUp className="h-4 w-4 mr-2" />
                Yes
              </Button>
              <Button
                variant={wouldRecommend === false ? "default" : "outline"}
                size="sm"
                onClick={() => setWouldRecommend(false)}
              >
                No
              </Button>
            </div>
          </div>

          {/* Feedback */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Additional Comments (Optional)</label>
            <Textarea
              placeholder="Tell us about your experience..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} disabled={submitting}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              disabled={!isFormValid || submitting}
              className="flex-1"
            >
              {submitting ? 'Submitting...' : 'Submit Rating'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceRatingModal;