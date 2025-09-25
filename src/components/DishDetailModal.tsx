import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/context/CartContext";
import { MenuItem, mockReviews, mockCombos } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";
import { Star, Plus, Minus, Heart, AlertTriangle, Flame, Leaf, Zap } from "lucide-react";
import { ComboSuggestionModal } from "./ComboSuggestionModal";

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

interface DishDetailModalProps {
  dish: MenuItem;
  isOpen: boolean;
  onClose: () => void;
}

export const DishDetailModal = ({ dish, isOpen, onClose }: DishDetailModalProps) => {
  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState<'Less' | 'Normal' | 'Extra'>('Normal');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [showComboModal, setShowComboModal] = useState(false);
  const [suggestedCombo, setSuggestedCombo] = useState<any>(null);
  
  const { addItem } = useCart();

  const dishReviews = mockReviews.filter(review => review.menuItemId === dish.id);

  const getTagColor = (tag: string) => {
    switch (tag) {
      case 'Veg': return 'bg-green-100 text-green-800';
      case 'Non-Veg': return 'bg-red-100 text-red-800';
      case 'Spicy': return 'bg-orange-100 text-orange-800';
      case 'High-Cal': return 'bg-purple-100 text-purple-800';
      case 'Low-Cal': return 'bg-blue-100 text-blue-800';
      case 'Healthy': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTagIcon = (tag: string) => {
    switch (tag) {
      case 'Veg': return <Leaf className="w-3 h-3" />;
      case 'Non-Veg': return <Flame className="w-3 h-3" />;
      case 'Spicy': return <Zap className="w-3 h-3" />;
      default: return null;
    }
  };

  const handleAddToCart = () => {
    addItem(dish, quantity, spiceLevel);
    
    // Check for combo suggestions
    const relevantCombo = mockCombos.find(combo => combo.items.includes(dish.id));
    if (relevantCombo) {
      setSuggestedCombo(relevantCombo);
      setShowComboModal(true);
    } else {
      toast({
        title: "Added to Cart! 🛒",
        description: `${quantity}x ${dish.name} added to your cart`
      });
      onClose();
    }
  };

  const handleAddReview = () => {
    toast({
      title: "Review Submitted! ⭐",
      description: "Thank you for your feedback!"
    });
    setShowReviewForm(false);
    setNewReview({ rating: 5, comment: '' });
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">{dish.name}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Image and Basic Info */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="relative w-full h-64 overflow-hidden rounded-lg">
                  <img 
                    src={imageMap[dish.image] || dish.image} 
                    alt={dish.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {dish.tags.map((tag) => (
                    <Badge 
                      key={tag} 
                      className={`${getTagColor(tag)} flex items-center gap-1`}
                    >
                      {getTagIcon(tag)}
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xl font-bold text-primary">₹{dish.price}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="font-medium">{dish.rating}</span>
                      <span className="text-muted-foreground">({dish.reviewCount} reviews)</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{dish.description}</p>
                </div>

                {/* Nutrition & Allergens */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">Calories</p>
                    <p className="text-lg font-bold text-primary">{dish.calories} kcal</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Vendor</p>
                    <p className="text-lg font-bold">{dish.vendor}</p>
                  </div>
                </div>

                {dish.allergens && dish.allergens.length > 0 && (
                  <div className="flex items-center space-x-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="text-sm font-medium text-orange-800">Allergen Alert</p>
                      <p className="text-xs text-orange-600">Contains: {dish.allergens.join(', ')}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Ingredients */}
            {dish.ingredients && (
              <div>
                <h4 className="font-semibold mb-2">Ingredients</h4>
                <p className="text-muted-foreground">{dish.ingredients.join(', ')}</p>
              </div>
            )}

            {/* Customization Options */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Quantity</Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {dish.spiceLevel && (
                <div>
                  <Label className="text-sm font-medium">Spice Level</Label>
                  <Select value={spiceLevel} onValueChange={(value: 'Less' | 'Normal' | 'Extra') => setSpiceLevel(value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Less">Less Spicy 🌶️</SelectItem>
                      <SelectItem value="Normal">Normal 🌶️🌶️</SelectItem>
                      <SelectItem value="Extra">Extra Spicy 🌶️🌶️🌶️</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <Button 
                onClick={handleAddToCart}
                className="flex-1 bg-primary hover:bg-primary/90 text-lg py-6"
                size="lg"
              >
                Add to Cart - ₹{dish.price * quantity}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => toast({
                  title: "Added to Favorites! ❤️",
                  description: `${dish.name} saved to your favorites`
                })}
                className="px-6"
              >
                <Heart className="w-5 h-5" />
              </Button>
            </div>

            {/* Reviews Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold">Reviews ({dishReviews.length})</h4>
                <Button 
                  variant="outline" 
                  onClick={() => setShowReviewForm(true)}
                  disabled={showReviewForm}
                >
                  Write Review
                </Button>
              </div>

              {showReviewForm && (
                <div className="p-4 border rounded-lg mb-4">
                  <div className="space-y-4">
                    <div>
                      <Label>Rating</Label>
                      <div className="flex space-x-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setNewReview({ ...newReview, rating: star })}
                            className={`text-2xl ${star <= newReview.rating ? 'text-yellow-500' : 'text-gray-300'}`}
                          >
                            ⭐
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>Comment</Label>
                      <Textarea
                        placeholder="Share your experience with this dish..."
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                    <div className="flex space-x-2">
                      <Button onClick={handleAddReview} size="sm">
                        Submit Review
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => setShowReviewForm(false)} 
                        size="sm"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4 max-h-64 overflow-y-auto">
                {dishReviews.map((review) => (
                  <div key={review.id} className="border-b pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{review.userName}</span>
                        <div className="flex">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">{review.date}</span>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </div>
                ))}

                {dishReviews.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">
                    No reviews yet. Be the first to review this dish!
                  </p>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {suggestedCombo && (
        <ComboSuggestionModal
          combo={suggestedCombo}
          isOpen={showComboModal}
          onClose={() => {
            setShowComboModal(false);
            setSuggestedCombo(null);
            onClose();
          }}
          originalDish={dish}
          originalQuantity={quantity}
        />
      )}
    </>
  );
};