import { useUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { firstOrdersCount } from "@/data/mockData";

const Index = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  if (user) {
    if (user.type === 'student') {
      navigate('/student-dashboard');
    } else {
      navigate('/vendor-dashboard');
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-soft-grey">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-4">
            🍽️ Campus Canteen
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Order fresh, delicious meals with smart combos and AI suggestions
          </p>
          
          {/* FIRST10 Banner */}
          <div className="inline-flex items-center bg-gradient-to-r from-orange to-orange/80 text-white px-6 py-3 rounded-full animate-pulse mb-8">
            <span className="font-bold">🎉 FIRST 10 ORDERS: 15% OFF!</span>
            <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-sm">
              {firstOrdersCount}/10 used
            </span>
          </div>
        </div>

        {/* Login Options */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Student Login */}
          <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-primary/20 hover:border-primary/40">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-teal rounded-full mx-auto mb-6 flex items-center justify-center text-3xl">
                🎓
              </div>
              <h2 className="text-2xl font-bold text-primary mb-4">Student Portal</h2>
              <p className="text-muted-foreground mb-6">
                Browse menus, track nutrition, get AI combo suggestions, and split bills with friends
              </p>
              <Button 
                onClick={() => navigate('/student-login')}
                className="w-full bg-primary hover:bg-primary/90 text-white py-3 text-lg"
                size="lg"
              >
                Sign in as Student
              </Button>
            </CardContent>
          </Card>

          {/* Vendor Login */}
          <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-secondary/20 hover:border-secondary/40">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-secondary to-deep-blue rounded-full mx-auto mb-6 flex items-center justify-center text-3xl">
                👨‍🍳
              </div>
              <h2 className="text-2xl font-bold text-secondary mb-4">Vendor Portal</h2>
              <p className="text-muted-foreground mb-6">
                Manage menus, track orders, update ETAs, and view analytics dashboard
              </p>
              <Button 
                onClick={() => navigate('/vendor-login')}
                className="w-full bg-secondary hover:bg-secondary/90 text-white py-3 text-lg"
                size="lg"
              >
                Sign in as Vendor
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Features Preview */}
        <div className="max-w-6xl mx-auto mt-16">
          <h3 className="text-3xl font-bold text-center text-primary mb-12">Why Choose Campus Canteen?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal to-primary rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
                🤖
              </div>
              <h4 className="text-xl font-semibold mb-2">AI-Powered Suggestions</h4>
              <p className="text-muted-foreground">Smart combo recommendations and personalized meal suggestions</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange to-accent rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
                📊
              </div>
              <h4 className="text-xl font-semibold mb-2">Nutrition Tracking</h4>
              <p className="text-muted-foreground">Monitor your daily intake with detailed calorie and health insights</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-success to-info rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
                👥
              </div>
              <h4 className="text-xl font-semibold mb-2">Group Orders & Splitting</h4>
              <p className="text-muted-foreground">Order together and split bills seamlessly with friends</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
