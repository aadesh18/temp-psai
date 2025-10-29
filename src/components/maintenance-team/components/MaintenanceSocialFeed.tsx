import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { 
  Heart, 
  MessageCircle, 
  Bookmark, 
  Share2, 
  Trophy,
  AlertTriangle,
  Star,
  ThumbsUp,
  BookmarkCheck,
  Megaphone,
  GraduationCap
} from 'lucide-react';
import { maintenanceSocialFeedData } from '../data/maintenanceSocialFeedData';

interface MaintenanceSocialFeedProps {
  className?: string;
}

const MaintenanceSocialFeed: React.FC<MaintenanceSocialFeedProps> = ({ className = '' }) => {
  const [interactions, setInteractions] = useState<{
    [key: string]: {
      liked: boolean;
      bookmarked: boolean;
      likes: number;
      comments: number;
    }
  }>({});

  const handleInteraction = (postId: string, type: 'like' | 'bookmark') => {
    setInteractions(prev => ({
      ...prev,
      [postId]: {
        ...prev[postId],
        [type]: !prev[postId]?.[type],
        ...(type === 'like' && {
          likes: (prev[postId]?.likes || 0) + (prev[postId]?.liked ? -1 : 1)
        })
      }
    }));
  };

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'recognition': return <Trophy className="h-4 w-4 text-yellow-400" />;
      case 'safety': return <AlertTriangle className="h-4 w-4 text-orange-400" />;
      case 'tip': return <Star className="h-4 w-4 text-blue-400" />;
      case 'company': return <ThumbsUp className="h-4 w-4 text-green-400" />;
      case 'announcement': return <Megaphone className="h-4 w-4 text-purple-400" />;
      case 'training': return <GraduationCap className="h-4 w-4 text-indigo-400" />;
      default: return null;
    }
  };

  const getPostTypeBadge = (type: string) => {
    const colors = {
      recognition: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      safety: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      tip: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      company: 'bg-green-500/20 text-green-300 border-green-500/30',
      announcement: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      training: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500/20 text-gray-300';
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <Megaphone className="h-5 w-5 mr-2 text-red-400" />
          Company Updates
        </h3>
        <Badge variant="outline" className="text-white border-white/30 bg-white/10">
          {maintenanceSocialFeedData.length} Posts
        </Badge>
      </div>

      <Carousel className="w-full">
        <CarouselContent className="-ml-2 md:-ml-4">
          {maintenanceSocialFeedData.map((post) => {
            const postInteractions = interactions[post.id] || {
              liked: false,
              bookmarked: false,
              likes: post.likes,
              comments: post.comments
            };

            return (
              <CarouselItem key={post.id} className="pl-2 md:pl-4 basis-[85%] md:basis-[80%]">
                <Card className="h-full bg-white/10 backdrop-blur-md border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:bg-white/15">
                  <CardContent className="p-4 space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10 border-2 border-white/20">
                          <AvatarImage src={post.author.avatar} />
                          <AvatarFallback className="bg-red-600 text-white">
                            {post.author.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-sm text-white">{post.author.name}</p>
                          <p className="text-xs text-white/80">{post.author.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getPostTypeIcon(post.type)}
                        <Badge className={getPostTypeBadge(post.type)} variant="outline">
                          {post.type}
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-base leading-tight text-white">{post.title}</h4>
                      <p className="text-sm text-white/90 leading-relaxed">{post.content}</p>
                      
                      {post.image && (
                        <div className="rounded-lg overflow-hidden bg-white/5 border border-white/10">
                          <img 
                            src={`https://images.unsplash.com/${post.image}?w=400&h=200&fit=crop`}
                            alt="Post content"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                      )}

                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {post.tags.map((tag, index) => (
                            <Badge key={index} className="text-xs bg-white/10 text-white/80 border-white/20">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/20">
                      <div className="flex items-center space-x-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleInteraction(post.id, 'like')}
                          className={`h-8 px-2 hover:bg-white/10 text-white/80 hover:text-white ${
                            postInteractions.liked 
                              ? 'text-red-400 bg-red-500/20 hover:bg-red-500/30' 
                              : ''
                          }`}
                        >
                          <Heart className={`h-4 w-4 mr-1 ${postInteractions.liked ? 'fill-current' : ''}`} />
                          {postInteractions.likes}
                        </Button>
                        
                        <Button variant="ghost" size="sm" className="h-8 px-2 text-white/80 hover:text-white hover:bg-white/10">
                          <MessageCircle className="h-4 w-4 mr-1" />
                          {postInteractions.comments}
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleInteraction(post.id, 'bookmark')}
                          className={`h-8 px-2 hover:bg-white/10 text-white/80 hover:text-white ${
                            postInteractions.bookmarked 
                              ? 'text-blue-400 bg-blue-500/20 hover:bg-blue-500/30' 
                              : ''
                          }`}
                        >
                          {postInteractions.bookmarked ? (
                            <BookmarkCheck className="h-4 w-4 fill-current" />
                          ) : (
                            <Bookmark className="h-4 w-4" />
                          )}
                        </Button>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" className="h-8 px-2 text-white/80 hover:text-white hover:bg-white/10">
                          <Share2 className="h-4 w-4" />
                        </Button>
                        <span className="text-xs text-white/60">{post.timestamp}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="left-0 bg-white/20 hover:bg-white/30 border-white/30 text-white backdrop-blur-sm" />
        <CarouselNext className="right-0 bg-white/20 hover:bg-white/30 border-white/30 text-white backdrop-blur-sm" />
      </Carousel>
    </div>
  );
};

export default MaintenanceSocialFeed;