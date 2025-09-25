import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, TrendingUp, Activity } from "lucide-react";

const NutritionDashboard = () => {
  const navigate = useNavigate();

  // Mock nutrition data
  const weeklyCalories = 1850; // Last 7 days
  const dailyTarget = 2200;
  const nutritionScore = 75; // Good/Moderate/High scale
  
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b p-4">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => navigate('/student-dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold">Nutrition Dashboard</h1>
        </div>
      </header>

      <div className="container mx-auto p-6 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="w-5 h-5" />
                <span>Daily Intake</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Calories Today</span>
                  <span className="font-bold">1,650 / 2,200</span>
                </div>
                <Progress value={75} className="h-3" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">4</p>
                  <p className="text-sm text-muted-foreground">Healthy meals</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="text-2xl font-bold text-orange-600">3</p>
                  <p className="text-sm text-muted-foreground">High-cal items</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Nutrition Score</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">75/100</div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-100 text-yellow-800">
                  Moderate
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Balanced Meals</span>
                  <span>Good ✅</span>
                </div>
                <div className="flex justify-between">
                  <span>Calorie Control</span>
                  <span>Moderate ⚠️</span>
                </div>
                <div className="flex justify-between">
                  <span>Variety</span>
                  <span>Good ✅</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>🤖 AI Nutrition Suggestions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                <p className="font-medium text-blue-800 mb-1">Weekly Summary</p>
                <p className="text-blue-700">
                  You had high-calorie meals 4/7 days this week. Try adding more salads and fresh juices tomorrow for better balance! 🥗
                </p>
              </div>
              
              <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded">
                <p className="font-medium text-green-800 mb-1">Recommendation</p>
                <p className="text-green-700">
                  Great job maintaining variety! Consider the Tiffin (Mixed) for a healthy, balanced meal next time.
                </p>
              </div>
              
              <div className="p-4 bg-orange-50 border-l-4 border-orange-400 rounded">
                <p className="font-medium text-orange-800 mb-1">Health Tip</p>
                <p className="text-orange-700">
                  Pair high-calorie items with Fresh Orange Juice to add vitamins and fiber to your meal.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NutritionDashboard;