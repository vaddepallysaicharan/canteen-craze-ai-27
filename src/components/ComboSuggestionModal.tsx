import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { mockMenuItems, MenuItem } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";
import { Sparkles, Check, X } from "lucide-react";

interface ComboSuggestionModalProps {
  combo: {
    id: string;
    name: string;
    items: string[];
    originalPrice: number;
    discountedPrice: number;
    discount: number;
  };
  isOpen: boolean;
  onClose: () => void;
  originalDish: MenuItem;
  originalQuantity: number;
}

export const ComboSuggestionModal = ({ 
  combo, 
  isOpen, 
  onClose, 
  originalDish, 
  originalQuantity 
}: ComboSuggestionModalProps) => {
  const { addItem, applyCombo } = useCart();

  const comboItems = combo.items.map(itemId => 
    mockMenuItems.find(item => item.id === itemId)
  ).filter(Boolean) as MenuItem[];

  const additionalItems = comboItems.filter(item => item.id !== originalDish.id);

  const handleAcceptCombo = () => {
    // Add additional items to cart
    additionalItems.forEach(item => {
      addItem(item, 1);
    });

    // Apply combo discount
    applyCombo(combo);

    toast({
      title: "Combo Applied! ✨",
      description: `${combo.name} added with ${combo.discount}% discount`,
    });

    onClose();
  };

  const handleDecline = () => {
    toast({
      title: "Added to Cart! 🛒",
      description: `${originalQuantity}x ${originalDish.name} added to your cart`
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-xl">
            <Sparkles className="w-6 h-6 text-primary" />
            <span>AI Combo Suggestion</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Suggestion Message */}
          <div className="text-center p-4 bg-gradient-to-r from-primary/10 to-teal/10 rounded-lg">
            <p className="text-lg font-medium text-primary mb-2">
              🤖 Great choice! Complete your meal?
            </p>
            <p className="text-sm text-muted-foreground">
              I recommend adding these items for a perfect combo and extra savings!
            </p>
          </div>

          {/* Current Order */}
          <Card>
            <CardContent className="p-4">
              <h4 className="font-medium mb-3 text-success">✅ Already in Cart:</h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-2xl">
                    {originalDish.category === 'lunch' ? '🍽️' : 
                     originalDish.category === 'desserts' ? '🍰' : '☕'}
                  </div>
                  <div>
                    <p className="font-medium">{originalDish.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {originalQuantity}</p>
                  </div>
                </div>
                <p className="font-bold">₹{originalDish.price * originalQuantity}</p>
              </div>
            </CardContent>
          </Card>

          {/* Suggested Additional Items */}
          <Card className="border-2 border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-primary">💡 Add to Complete Combo:</h4>
                <Badge className="bg-orange text-white">
                  Save {combo.discount}%
                </Badge>
              </div>
              
              <div className="space-y-3">
                {additionalItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-2xl">
                        {item.category === 'lunch' ? '🍽️' : 
                         item.category === 'desserts' ? '🍰' : '☕'}
                      </div>
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    <p className="font-bold">₹{item.price}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pricing Summary */}
          <Card className="bg-gradient-to-r from-orange/10 to-accent/10">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Individual Items:</span>
                  <span className="line-through text-muted-foreground">₹{combo.originalPrice}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-primary">
                  <span>Combo Price:</span>
                  <span>₹{combo.discountedPrice}</span>
                </div>
                <div className="flex justify-between text-sm font-medium text-success">
                  <span>You Save:</span>
                  <span>₹{combo.originalPrice - combo.discountedPrice}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={handleDecline}
              className="flex items-center space-x-2"
            >
              <X className="w-4 h-4" />
              <span>No Thanks</span>
            </Button>
            <Button
              onClick={handleAcceptCombo}
              className="bg-primary hover:bg-primary/90 flex items-center space-x-2"
            >
              <Check className="w-4 h-4" />
              <span>Add Combo</span>
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            💡 Pro tip: Combos are AI-curated for the perfect flavor balance and maximum savings!
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};