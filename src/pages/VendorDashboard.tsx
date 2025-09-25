import { useUser } from "@/context/UserContext";
import { useOrders } from "@/context/OrderContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockOrders, mockMenuItems } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";

const VendorDashboard = () => {
  const { user, logout } = useUser();
  const { updateOrderStatus } = useOrders();
  const navigate = useNavigate();

  const vendorItems = mockMenuItems.filter(item => {
    if (user?.vendorCategory === 'lunch') return item.category === 'lunch';
    if (user?.vendorCategory === 'desserts') return item.category === 'desserts';
    if (user?.vendorCategory === 'drinks') return item.category === 'drinks';
    return false;
  });

  const handleStatusUpdate = (orderId: string, status: any) => {
    updateOrderStatus(orderId, status);
    toast({
      title: "Order Updated",
      description: `Order ${orderId} marked as ${status}`
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">{user?.name} Dashboard</h1>
          <Button onClick={() => { logout(); navigate('/'); }}>Logout</Button>
        </div>
      </header>

      <div className="container mx-auto p-6 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Live Orders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockOrders.map((order) => (
                <div key={order.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold">{order.id}</h4>
                      <p className="text-sm text-muted-foreground">{order.studentName}</p>
                    </div>
                    <Badge>{order.status}</Badge>
                  </div>
                  <div className="space-y-1">
                    {order.items.map((item) => (
                      <p key={item.id} className="text-sm">{item.quantity}x {item.name}</p>
                    ))}
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button size="sm" onClick={() => handleStatusUpdate(order.id, 'Preparing')}>
                      Accept
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleStatusUpdate(order.id, 'Ready')}>
                      Mark Ready
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Menu Items ({vendorItems.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {vendorItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center border-b pb-2">
                  <div>
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">₹{item.price}</p>
                  </div>
                  <Button size="sm" variant="outline">Edit</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;