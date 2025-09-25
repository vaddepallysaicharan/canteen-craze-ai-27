import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { mockMenuItems, mockCombos, firstOrdersCount, getFirstOrderDiscount } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";
import { Search, ShoppingCart, User, MessageCircle, Bell, Star, Flame, Leaf, Zap, Users } from "lucide-react";
import { ChatBot } from "@/components/ChatBot";
import { DishDetailModal } from "@/components/DishDetailModal";
import { EnhancedFoodCard } from "@/components/EnhancedFoodCard";
import { MenuItem } from "@/data/mockData";
const StudentDashboard = () => {
  const {
    user,
    logout
  } = useUser();
  const {
    items: cartItems
  } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [showChatBot, setShowChatBot] = useState(false);
  const categories = [{
    id: 'lunch',
    name: 'Lunch',
    emoji: '🍽️',
    color: 'bg-gradient-to-br from-orange to-accent',
    description: 'Hearty meals & mains'
  }, {
    id: 'desserts',
    name: 'Desserts',
    emoji: '🍰',
    color: 'bg-gradient-to-br from-pink-400 to-pink-600',
    description: 'Sweet treats & indulgence'
  }, {
    id: 'drinks',
    name: 'Drinks & Juices',
    emoji: '☕',
    color: 'bg-gradient-to-br from-blue-400 to-blue-600',
    description: 'Refreshing beverages'
  }];
  const featuredItems = mockMenuItems.slice(0, 4);
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out successfully",
      description: "Come back soon!"
    });
    navigate('/');
  };
  const getTagColor = (tag: string) => {
    switch (tag) {
      case 'Veg':
        return 'bg-green-100 text-green-800';
      case 'Non-Veg':
        return 'bg-red-100 text-red-800';
      case 'Spicy':
        return 'bg-orange-100 text-orange-800';
      case 'High-Cal':
        return 'bg-purple-100 text-purple-800';
      case 'Low-Cal':
        return 'bg-blue-100 text-blue-800';
      case 'Healthy':
        return 'bg-emerald-100 text-emerald-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const getTagIcon = (tag: string) => {
    switch (tag) {
      case 'Veg':
        return <Leaf className="w-3 h-3" />;
      case 'Non-Veg':
        return <Flame className="w-3 h-3" />;
      case 'Spicy':
        return <Zap className="w-3 h-3" />;
      default:
        return null;
    }
  };
  return <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-slate-900">🍽️ Campus Canteen</h1>
              {getFirstOrderDiscount() > 0 && <div className="bg-gradient-to-r from-orange to-accent text-white px-3 py-1 text-sm animate-pulse rounded-sm">
                  <span className="font-semibold">FIRST10: {getFirstOrderDiscount()}% OFF!</span>
                  <span className="ml-1 opacity-75">({firstOrdersCount}/10)</span>
                </div>}
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input placeholder="Search dishes..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10 w-64" />
              </div>

              <Button onClick={() => navigate('/group-order')} variant="outline" className="hover:bg-primary/10">
                <Users className="w-4 h-4 mr-2" />
                Group Order
              </Button>
              
              <Button onClick={() => navigate('/cart')} variant="outline" className="relative hover:bg-primary/10">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart
                {cartItemCount > 0 && <Badge className="absolute -top-2 -right-2 bg-orange text-white">
                    {cartItemCount}
                  </Badge>}
              </Button>

              {/* Notifications */}
              <Button variant="outline" size="icon">
                <Bell className="w-4 h-4" />
              </Button>

              {/* User Menu */}
              <div className="flex items-center space-x-2">
                <Button variant="outline" onClick={() => navigate('/nutrition')}>
                  <User className="w-4 h-4 mr-2" />
                  {user?.name}
                </Button>
                <Button variant="ghost" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {user?.name}! 👋
          </h2>
          <p className="text-muted-foreground">
            What would you like to order today?
          </p>
        </div>

        {/* Hero Combos Carousel */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-primary/10 to-teal/10 border-primary/20">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-primary mb-4">🔥 Today's Special Combos</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {mockCombos.map(combo => <div key={combo.id} className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm">
                    <div>
                      <h4 className="font-semibold">{combo.name}</h4>
                      <p className="text-sm text-muted-foreground">Save {combo.discount}%</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-lg font-bold text-primary">₹{combo.discountedPrice}</span>
                        <span className="text-sm text-muted-foreground line-through">₹{combo.originalPrice}</span>
                      </div>
                    </div>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      Order Now
                    </Button>
                  </div>)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Categories */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-6">Browse Categories</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map(category => <Card key={category.id} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 hover:border-primary/40" onClick={() => navigate(`/category/${category.id}`)}>
                <CardContent className="p-8 text-center">
                  <div className={`w-20 h-20 ${category.color} rounded-full mx-auto mb-6 flex items-center justify-center text-3xl`}>
                    {category.emoji}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{category.name}</h3>
                  <p className="text-muted-foreground mb-4">{category.description}</p>
                  <Button className="w-full">
                    Browse {category.name}
                  </Button>
                </CardContent>
              </Card>)}
          </div>
        </div>

        {/* Featured Items */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-6">Featured Today</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map(item => <EnhancedFoodCard key={item.id} item={item} onViewDetails={setSelectedDish} showQuickAdd={true} />)}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer" onClick={() => navigate('/order-tracking')}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-info to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Bell className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Track Orders</h4>
              <p className="text-muted-foreground text-sm">Check your order status and ETA</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer" onClick={() => navigate('/nutrition')}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-success to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Nutrition Dashboard</h4>
              <p className="text-muted-foreground text-sm">Track your health and diet goals</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer" onClick={() => navigate('/group-order')}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal to-teal-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Group Orders</h4>
              <p className="text-muted-foreground text-sm">Order together and split bills</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer" onClick={() => setShowChatBot(true)}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">AI Assistant</h4>
              <p className="text-muted-foreground text-sm">Get recommendations and help</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Floating AI Chat Button */}
      <Button className="fixed bottom-6 right-6 rounded-full w-14 h-14 bg-primary hover:bg-primary/90 shadow-lg z-50" onClick={() => setShowChatBot(true)}>
        <MessageCircle className="w-6 h-6" />
      </Button>

      {/* Modals */}
      {selectedDish && <DishDetailModal dish={selectedDish} isOpen={!!selectedDish} onClose={() => setSelectedDish(null)} />}

      {showChatBot && <ChatBot isOpen={showChatBot} onClose={() => setShowChatBot(false)} />}
    </div>;
};
export default StudentDashboard;