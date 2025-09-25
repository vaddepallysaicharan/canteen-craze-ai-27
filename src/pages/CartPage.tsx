import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Users } from "lucide-react";

const CartPage = () => {
  const { items, total, subtotal, comboDiscount, firstOrderDiscount } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/order-tracking');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b p-4">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => navigate('/student-dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold">Your Cart ({items.length})</h1>
        </div>
      </header>

      <div className="container mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Order Items</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Your cart is empty. Start adding delicious items!
                  </p>
                ) : (
                  items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between border-b pb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center text-2xl">
                          {item.category === 'lunch' ? '🍽️' : 
                           item.category === 'desserts' ? '🍰' : '☕'}
                        </div>
                        <div>
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            Qty: {item.quantity} • ₹{item.price} each
                          </p>
                        </div>
                      </div>
                      <p className="font-bold">₹{item.price * item.quantity}</p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{subtotal}</span>
              </div>
              {comboDiscount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Combo Discount:</span>
                  <span>-₹{comboDiscount}</span>
                </div>
              )}
              {firstOrderDiscount > 0 && (
                <div className="flex justify-between text-orange-600">
                  <span>FIRST10 Discount:</span>
                  <span>-₹{firstOrderDiscount}</span>
                </div>
              )}
              <div className="border-t pt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span className="text-primary">₹{total}</span>
                </div>
              </div>
              <Button 
                className="w-full bg-primary hover:bg-primary/90 py-6 text-lg"
                onClick={handleCheckout}
                disabled={items.length === 0}
              >
                Place Order
              </Button>
              
              <Button 
                variant="outline"
                className="w-full py-4"
                onClick={() => navigate('/group-order')}
                disabled={items.length === 0}
              >
                <Users className="w-5 h-5 mr-2" />
                Create Group Order
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CartPage;