import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { mockOrders, Order } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';
import { Clock, CheckCircle, Package, Truck, Bell, Search, Filter } from 'lucide-react';
import { PulsingBadge } from './PulsingBadge';
import { LoadingSpinner } from './LoadingSpinner';
import { AnimatedCounter } from './AnimatedCounter';

interface RealTimeVendorDashboardProps {
  vendorCategory: string;
}

export const RealTimeVendorDashboard: React.FC<RealTimeVendorDashboardProps> = ({ vendorCategory }) => {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Queued' | 'Preparing' | 'Ready' | 'Completed'>('All');
  const [updatingOrders, setUpdatingOrders] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  // Simulate real-time order updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new orders coming in
      if (Math.random() > 0.8) {
        const newOrder: Order = {
          id: `#${Date.now().toString().slice(-3)}`,
          studentId: 'S101',
          studentName: 'New Customer',
          items: [{ id: 'L001', name: 'Biryani', quantity: 1, price: 120 }],
          total: 120,
          status: 'Queued',
          timestamp: new Date().toISOString(),
          eta: '25 mins',
          queueNumber: orders.length + 1
        };
        
        setOrders(prev => [newOrder, ...prev]);
        
        toast({
          title: "New Order! 🆕",
          description: `Order ${newOrder.id} from ${newOrder.studentName}`,
        });
      }
    }, 15000); // New order every 15 seconds

    return () => clearInterval(interval);
  }, [orders.length, toast]);

  const updateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    setUpdatingOrders(prev => new Set(prev).add(orderId));
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: newStatus, eta: newStatus === 'Ready' ? '0 mins' : order.eta }
        : order
    ));
    
    setUpdatingOrders(prev => {
      const newSet = new Set(prev);
      newSet.delete(orderId);
      return newSet;
    });

    toast({
      title: "Order Updated! ✅",
      description: `Order ${orderId} is now ${newStatus.toLowerCase()}`,
    });
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Queued': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Preparing': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Ready': return 'bg-green-100 text-green-800 border-green-300';
      case 'Completed': return 'bg-gray-100 text-gray-800 border-gray-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'Queued': return <Clock className="w-4 h-4" />;
      case 'Preparing': return <Package className="w-4 h-4" />;
      case 'Ready': return <CheckCircle className="w-4 h-4" />;
      case 'Completed': return <Truck className="w-4 h-4" />;
    }
  };

  const getNextAction = (status: Order['status']) => {
    switch (status) {
      case 'Queued': return { action: 'Preparing', label: 'Start Preparing', variant: 'default' as const };
      case 'Preparing': return { action: 'Ready', label: 'Mark Ready', variant: 'default' as const };
      case 'Ready': return { action: 'Completed', label: 'Mark Completed', variant: 'secondary' as const };
      case 'Completed': return null;
    }
  };

  const statusCounts = {
    Queued: orders.filter(o => o.status === 'Queued').length,
    Preparing: orders.filter(o => o.status === 'Preparing').length,
    Ready: orders.filter(o => o.status === 'Ready').length,
    Completed: orders.filter(o => o.status === 'Completed').length,
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="text-sm text-muted-foreground">Queued</p>
                <p className="text-2xl font-bold text-yellow-600">
                  <AnimatedCounter value={statusCounts.Queued} />
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Preparing</p>
                <p className="text-2xl font-bold text-blue-600">
                  <AnimatedCounter value={statusCounts.Preparing} />
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Ready</p>
                <p className="text-2xl font-bold text-green-600">
                  <AnimatedCounter value={statusCounts.Ready} />
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Truck className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-gray-600">
                  <AnimatedCounter value={statusCounts.Completed} />
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex space-x-2">
              {['All', 'Queued', 'Preparing', 'Ready', 'Completed'].map(status => (
                <Button
                  key={status}
                  variant={statusFilter === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter(status as any)}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Live Orders ({filteredOrders.length})</span>
            {statusCounts.Queued > 0 && (
              <PulsingBadge variant="destructive" pulse>
                {statusCounts.Queued} pending
              </PulsingBadge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No orders found</p>
            </div>
          ) : (
            filteredOrders.map(order => (
              <div 
                key={order.id} 
                className={`border rounded-lg p-4 transition-all duration-300 ${
                  order.status === 'Queued' ? 'border-yellow-300 bg-yellow-50 animate-pulse-glow' : 
                  order.status === 'Ready' ? 'border-green-300 bg-green-50' : 'border-border'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Badge className={getStatusColor(order.status)}>
                      {getStatusIcon(order.status)}
                      <span className="ml-1">{order.status}</span>
                    </Badge>
                    <div>
                      <h4 className="font-semibold">{order.id}</h4>
                      <p className="text-sm text-muted-foreground">{order.studentName}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-bold">₹{order.total}</p>
                    <p className="text-xs text-muted-foreground">ETA: {order.eta}</p>
                  </div>
                </div>
                
                <div className="mb-3">
                  <p className="text-sm font-medium mb-1">Items:</p>
                  <div className="space-y-1">
                    {order.items.map(item => (
                      <p key={item.id} className="text-sm text-muted-foreground">
                        {item.quantity}x {item.name}
                      </p>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  {getNextAction(order.status) && (
                    <Button
                      variant={getNextAction(order.status)!.variant}
                      size="sm"
                      onClick={() => updateOrderStatus(order.id, getNextAction(order.status)!.action as Order['status'])}
                      disabled={updatingOrders.has(order.id)}
                      className="flex-1"
                    >
                      {updatingOrders.has(order.id) ? (
                        <LoadingSpinner size="sm" />
                      ) : (
                        getNextAction(order.status)!.label
                      )}
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
};