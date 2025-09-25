import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockUsers } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";

const VendorLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useUser();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const vendor = mockUsers.vendors.find(v => v.email === email);
    
    if (vendor && password) {
      login(vendor);
      toast({
        title: "Login Successful!",
        description: `Welcome, ${vendor.name}!`
      });
      navigate('/vendor-dashboard');
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Try lunch@canteen.com, dessert@canteen.com, or drinks@canteen.com",
        variant: "destructive"
      });
    }
  };

  const handleQuickLogin = (vendorEmail: string) => {
    const vendor = mockUsers.vendors.find(v => v.email === vendorEmail);
    if (vendor) {
      login(vendor);
      toast({
        title: "Quick Login Successful!",
        description: `Welcome, ${vendor.name}!`
      });
      navigate('/vendor-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-soft-grey flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="mb-4 hover:bg-secondary/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <Card className="border-2 border-secondary/20 shadow-xl">
          <CardHeader className="text-center bg-gradient-to-r from-secondary to-deep-blue rounded-t-lg">
            <CardTitle className="text-2xl font-bold text-white">
              👨‍🍳 Vendor Login
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-secondary hover:bg-secondary/90 text-white py-3"
                size="lg"
              >
                Login
              </Button>
            </form>

            <div className="mt-8">
              <div className="text-center text-sm text-muted-foreground mb-4">
                Quick Demo Login
              </div>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  onClick={() => handleQuickLogin('lunch@canteen.com')}
                  className="w-full hover:bg-secondary/10"
                >
                  Login as Lunch Vendor 🍽️
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleQuickLogin('dessert@canteen.com')}
                  className="w-full hover:bg-secondary/10"
                >
                  Login as Dessert Vendor 🍰
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleQuickLogin('drinks@canteen.com')}
                  className="w-full hover:bg-secondary/10"
                >
                  Login as Drinks Vendor ☕
                </Button>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Demo credentials: Use any email from above with any password
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorLogin;