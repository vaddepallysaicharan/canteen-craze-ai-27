import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Heart, ShoppingCart, Zap } from 'lucide-react';
import { MenuItem } from '@/data/mockData';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useToast } from '@/hooks/use-toast';
import { InteractiveRating } from './InteractiveRating';
import { cn } from '@/lib/utils';

// Import all food images
import biryaniImg from '@/assets/biryani.jpg';
import pizzaImg from '@/assets/pizza.jpg';
import shawarmaImg from '@/assets/shawarma.jpg';
import tiffinImg from '@/assets/tiffin.jpg';
import gulabImg from '@/assets/gulab.jpg';
import brownieImg from '@/assets/brownie.jpg';
import icecreamImg from '@/assets/icecream.jpg';
import coffeeImg from '@/assets/coffee.jpg';
import coldcoffeeImg from '@/assets/coldcoffee.jpg';
import juiceImg from '@/assets/juice.jpg';
import sodaImg from '@/assets/soda.jpg';

const imageMap: { [key: string]: string } = {
  '@/assets/biryani.jpg': biryaniImg,
  '@/assets/pizza.jpg': pizzaImg,
  '@/assets/shawarma.jpg': shawarmaImg,
  '@/assets/tiffin.jpg': tiffinImg,
  '@/assets/gulab.jpg': gulabImg,
  '@/assets/brownie.jpg': brownieImg,
  '@/assets/icecream.jpg': icecreamImg,
  '@/assets/coffee.jpg': coffeeImg,
  '@/assets/coldcoffee.jpg': coldcoffeeImg,
  '@/assets/juice.jpg': juiceImg,
  '@/assets/soda.jpg': sodaImg,
};

interface EnhancedFoodCardProps {
  item: MenuItem;
  onViewDetails?: (item: MenuItem) => void;
  showQuickAdd?: boolean;
}

export const EnhancedFoodCard: React.FC<EnhancedFoodCardProps> = ({ 
  item, 
  onViewDetails,
  showQuickAdd = true 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { toast } = useToast();

  const handleFavoriteToggle = () => {
    toggleFavorite(item);
    toast({
      title: isFavorite(item.id) ? "Removed from favorites" : "Added to favorites",
      description: `${item.name} ${isFavorite(item.id) ? 'removed from' : 'added to'} your favorites`,
    });
  };

  const handleQuickAdd = () => {
    addItem(item, 1);
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart`,
    });
  };

  const getSpiceLevelColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-500';
      case 'Medium': return 'text-orange-500';
      case 'Low': return 'text-green-500';
      default: return 'text-muted-foreground';
    }
  };

  const getCaloriesBadgeColor = (calories: number) => {
    if (calories > 500) return 'bg-red-100 text-red-800';
    if (calories > 300) return 'bg-orange-100 text-orange-800';
    return 'bg-green-100 text-green-800';
  };

  return (
    <Card 
      className="group relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer transform bg-gradient-card border-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails?.(item)}
    >
      {/* Image Section with Overlay */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageMap[item.image] || item.image} 
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Enhanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Animated Favorite Button */}
        <Button
          size="sm"
          variant="ghost"
          className={cn(
            "absolute top-3 right-3 w-10 h-10 p-0 rounded-full bg-white/90 backdrop-blur-sm border border-white/20 transition-all duration-300 hover:scale-110",
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          )}
          onClick={(e) => {
            e.stopPropagation();
            handleFavoriteToggle();
          }}
        >
          <Heart 
            className={cn(
              "w-5 h-5 transition-all duration-300",
              isFavorite(item.id) 
                ? 'fill-pink text-pink animate-pulse' 
                : 'text-gray-600 hover:text-pink hover:scale-110'
            )}
          />
        </Button>

        {/* Enhanced Quick Add Button */}
        {showQuickAdd && (
          <Button
            size="sm"
            variant="food"
            className={cn(
              "absolute bottom-3 right-3 shadow-glow transition-all duration-300 hover:scale-105",
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            )}
            onClick={(e) => {
              e.stopPropagation();
              handleQuickAdd();
            }}
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            Add
          </Button>
        )}

        {/* Enhanced Flash Sale Badge */}
        {item.tags.includes('Flash Sale') && (
          <Badge variant="orange" className="absolute top-3 left-3 shadow-md animate-pulse">
            <Zap className="w-3 h-3 mr-1" />
            Flash Sale
          </Badge>
        )}
      </div>

      <CardContent className="p-5 bg-gradient-to-br from-white via-white to-gray-50/30">
        {/* Header with Interactive Rating */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-bold text-xl leading-tight text-gray-900 group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
            {item.name}
          </h3>
          <div className="flex items-center space-x-1 ml-2">
            <InteractiveRating 
              initialRating={item.rating} 
              readonly 
              size="sm"
            />
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">({item.reviewCount})</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
          {item.description}
        </p>

        {/* Enhanced Tags & Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {/* Veg/Non-Veg Badge */}
          <Badge 
            variant={item.isVeg ? "veg" : "nonveg"} 
            className="text-xs font-medium shadow-sm"
          >
            {item.isVeg ? '🌱 Veg' : '🍖 Non-Veg'}
          </Badge>
          
          {/* Spice Level */}
          {item.spiceLevel && (
            <Badge variant="spicy" className="text-xs font-medium shadow-sm">
              🌶️ {item.spiceLevel}
            </Badge>
          )}
          
          {/* Calories Badge */}
          <Badge 
            variant={item.calories > 500 ? "warning" : item.calories > 300 ? "info" : "success"}
            className="text-xs font-medium shadow-sm"
          >
            🔥 {item.calories} kcal
          </Badge>

          {/* Additional Tags */}
          {item.tags.slice(0, 1).map((tag) => (
            <Badge key={tag} variant="purple" className="text-xs font-medium shadow-sm">
              ✨ {tag}
            </Badge>
          ))}
        </div>

        {/* Enhanced Price and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">₹{item.price}</span>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald rounded-full"></span>
              {item.calories} calories
            </span>
          </div>
          
          {!showQuickAdd && (
            <Button size="sm" variant="food" className="shadow-glow hover:scale-105 transition-transform duration-200">
              <ShoppingCart className="w-4 h-4 mr-1" />
              Add to Cart
            </Button>
          )}
        </div>

        {/* Enhanced Allergen Warning */}
        {item.allergens && item.allergens.length > 0 && (
          <div className="mt-3 p-3 bg-gradient-to-r from-warning-light to-orange-light rounded-lg border border-warning/20">
            <p className="text-xs text-warning font-medium flex items-center gap-1">
              ⚠️ Contains: {item.allergens.join(', ')}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};