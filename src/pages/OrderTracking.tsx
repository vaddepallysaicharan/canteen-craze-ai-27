import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { mockOrders } from "@/data/mockData";
import { ArrowLeft, Clock, CheckCircle } from "lucide-react";

const OrderTracking = () => {
  const navigate = useNavigate();
  const currentOrder = mockOrders[0]; // Mock current order

  const getStatusProgress = (status: string) => {
    switch (status) {
      case 'Queued': return 25;
      case 'Preparing': return 50;
      case 'Ready': return 100;
      default: return 0;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b p-4">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => navigate('/student-dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold">Order Tracking</h1>
        </div>
      </header>

      <div className="container mx-auto p-6 max-w-2xl">
        <Card className="mb-6">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Order {currentOrder.id}</CardTitle>
              <Badge variant={currentOrder.status === 'Ready' ? 'default' : 'secondary'}>
                {currentOrder.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-muted-foreground">ETA: {currentOrder.eta}</span>
              </div>
              <Progress value={getStatusProgress(currentOrder.status)} className="h-2" />
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Order Timeline</h4>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="font-medium">Order Placed</p>
                    <p className="text-sm text-muted-foreground">12:30 PM</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className={`w-5 h-5 ${currentOrder.status !== 'Queued' ? 'text-green-500' : 'text-orange-500'}`} />
                  <div>
                    <p className="font-medium">Preparing</p>
                    <p className="text-sm text-muted-foreground">
                      {currentOrder.status !== 'Queued' ? 'In progress' : 'Waiting in queue'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className={`w-5 h-5 ${currentOrder.status === 'Ready' ? 'text-green-500' : 'text-gray-300'}`} />
                  <div>
                    <p className="font-medium">Ready for Pickup</p>
                    <p className="text-sm text-muted-foreground">
                      {currentOrder.status === 'Ready' ? 'Your order is ready!' : 'Estimated in 10 mins'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="font-semibold mb-2">Queue Status</h4>
              <div className="flex items-center justify-between">
                <span>Now Serving: #{currentOrder.queueNumber - 1}</span>
                <span className="font-medium">Your Number: #{currentOrder.queueNumber}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Order Items</h4>
              {currentOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>{item.quantity}x {item.name}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="border-t pt-2 flex justify-between font-bold">
                <span>Total</span>
                <span className="text-primary">₹{currentOrder.total}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OrderTracking;