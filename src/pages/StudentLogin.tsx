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

const StudentLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useUser();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const student = mockUsers.students.find(s => s.email === email);
    
    if (student && password) {
      login(student);
      toast({
        title: "Login Successful!",
        description: `Welcome back, ${student.name}!`
      });
      navigate('/student-dashboard');
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Try asha@student.com or rohit@student.com",
        variant: "destructive"
      });
    }
  };

  const handleQuickLogin = (studentEmail: string) => {
    const student = mockUsers.students.find(s => s.email === studentEmail);
    if (student) {
      login(student);
      toast({
        title: "Quick Login Successful!",
        description: `Welcome, ${student.name}!`
      });
      navigate('/student-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-soft-grey flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="mb-4 hover:bg-primary/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <Card className="border-2 border-primary/20 shadow-xl">
          <CardHeader className="text-center bg-gradient-to-r from-primary to-teal rounded-t-lg">
            <CardTitle className="text-2xl font-bold text-white">
              🎓 Student Login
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
                className="w-full bg-primary hover:bg-primary/90 text-white py-3"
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
                  onClick={() => handleQuickLogin('asha@student.com')}
                  className="w-full hover:bg-primary/10"
                >
                  Login as Asha Kumar (S101)
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleQuickLogin('rohit@student.com')}
                  className="w-full hover:bg-primary/10"
                >
                  Login as Rohit Rao (S102)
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

export default StudentLogin;