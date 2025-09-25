import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';
import { mockUsers } from '@/data/mockData';
import { ArrowLeft, Users, Plus, Minus, UserPlus, DollarSign, Check, Send } from 'lucide-react';
import { AnimatedCounter } from '@/components/AnimatedCounter';

interface GroupMember {
  id: string;
  name: string;
  email: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  total: number;
  status: 'pending' | 'accepted' | 'declined';
}

const GroupOrder = () => {
  const navigate = useNavigate();
  const { items: cartItems, total: cartTotal } = useCart();
  const { toast } = useToast();
  
  const [groupName, setGroupName] = useState('');
  const [splitMethod, setSplitMethod] = useState<'equal' | 'by-item'>('equal');
  const [members, setMembers] = useState<GroupMember[]>([
    {
      id: 'current-user',
      name: 'You (Asha Kumar)',
      email: 'asha@student.com',
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: cartTotal,
      status: 'accepted'
    }
  ]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [isCreatingGroup, setIsCreatingGroup] = useState(false);

  const addMember = () => {
    if (!inviteEmail) return;
    
    const mockMember = mockUsers.students.find(u => u.email === inviteEmail);
    if (!mockMember) {
      toast({
        title: "User not found",
        description: "Please enter a valid student email",
        variant: "destructive"
      });
      return;
    }

    if (members.find(m => m.email === inviteEmail)) {
      toast({
        title: "Already added",
        description: "This person is already in the group",
        variant: "destructive"
      });
      return;
    }

    const newMember: GroupMember = {
      id: mockMember.id,
      name: mockMember.name,
      email: mockMember.email,
      items: [],
      total: 0,
      status: 'pending'
    };

    setMembers([...members, newMember]);
    setInviteEmail('');
    
    toast({
      title: "Member added!",
      description: `${mockMember.name} has been invited to the group`,
    });

    // Simulate acceptance after 2 seconds
    setTimeout(() => {
      setMembers(prev => prev.map(m => 
        m.id === newMember.id ? { ...m, status: 'accepted' } : m
      ));
      toast({
        title: "Member joined!",
        description: `${mockMember.name} accepted the invitation`,
      });
    }, 2000);
  };

  const assignItemToMember = (itemId: string, memberId: string) => {
    const cartItem = cartItems.find(item => item.id === itemId);
    if (!cartItem) return;

    setMembers(prev => prev.map(member => {
      if (member.id === memberId) {
        const existingItem = member.items.find(item => item.id === itemId);
        if (existingItem) {
          const updatedItems = member.items.map(item =>
            item.id === itemId 
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
          return {
            ...member,
            items: updatedItems,
            total: updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
          };
        } else {
          const newItems = [...member.items, {
            id: cartItem.id,
            name: cartItem.name,
            price: cartItem.price,
            quantity: 1
          }];
          return {
            ...member,
            items: newItems,
            total: newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
          };
        }
      }
      return member;
    }));
  };

  const calculateEqualSplit = () => {
    return cartTotal / members.filter(m => m.status === 'accepted').length;
  };

  const createGroupOrder = async () => {
    setIsCreatingGroup(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Group order created! 🎉",
      description: "Notifications sent to all members",
    });
    
    setTimeout(() => {
      navigate('/order-tracking');
    }, 1500);
  };

  const acceptedMembers = members.filter(m => m.status === 'accepted');
  const totalAssigned = members.reduce((sum, member) => sum + member.total, 0);
  const remainingAmount = cartTotal - totalAssigned;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b p-4 sticky top-0 z-40">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => navigate('/cart')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Cart
          </Button>
          <h1 className="text-2xl font-bold">Create Group Order</h1>
        </div>
      </header>

      <div className="container mx-auto p-6 max-w-4xl">
        {/* Group Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Group Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Group Name</label>
              <Input
                placeholder="e.g., CS Department Lunch"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                className="mt-1"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium">Split Method</label>
              <Select value={splitMethod} onValueChange={(value: 'equal' | 'by-item') => setSplitMethod(value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equal">Split Equally</SelectItem>
                  <SelectItem value="by-item">Split By Items</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Add Members */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <UserPlus className="w-5 h-5" />
              <span>Invite Members</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-2">
              <Input
                placeholder="Enter student email..."
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="flex-1"
              />
              <Button onClick={addMember}>
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Try: rohit@student.com
            </p>
          </CardContent>
        </Card>

        {/* Members List */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Group Members ({acceptedMembers.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {members.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Badge 
                    variant={
                      member.status === 'accepted' ? 'default' : 
                      member.status === 'pending' ? 'secondary' : 'destructive'
                    }
                    className={member.status === 'pending' ? 'animate-pulse' : ''}
                  >
                    {member.status === 'accepted' && <Check className="w-3 h-3 mr-1" />}
                    {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                  </Badge>
                  
                  {splitMethod === 'equal' && member.status === 'accepted' ? (
                    <div className="text-right">
                      <p className="font-bold">₹<AnimatedCounter value={calculateEqualSplit()} /></p>
                      <p className="text-xs text-muted-foreground">Equal split</p>
                    </div>
                  ) : splitMethod === 'by-item' ? (
                    <div className="text-right">
                      <p className="font-bold">₹<AnimatedCounter value={member.total} /></p>
                      <p className="text-xs text-muted-foreground">{member.items.length} items</p>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Item Assignment (only for by-item split) */}
        {splitMethod === 'by-item' && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Assign Items to Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">₹{item.price} × {item.quantity}</p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {acceptedMembers.map((member) => (
                        <Button
                          key={member.id}
                          variant="outline"
                          size="sm"
                          onClick={() => assignItemToMember(item.id, member.id)}
                          className="text-xs"
                        >
                          +{member.name.split(' ')[0]}
                        </Button>
                      ))}
                    </div>
                  </div>
                ))}
                
                {splitMethod === 'by-item' && remainingAmount > 0 && (
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <p className="text-orange-800 font-medium">
                      ₹{remainingAmount.toFixed(2)} still needs to be assigned
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Order Summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5" />
              <span>Order Summary</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Total Order Value:</span>
                <span className="font-bold">₹<AnimatedCounter value={cartTotal} /></span>
              </div>
              <div className="flex justify-between">
                <span>Number of Members:</span>
                <span>{acceptedMembers.length}</span>
              </div>
              {splitMethod === 'equal' && (
                <div className="flex justify-between text-lg font-bold">
                  <span>Per Person:</span>
                  <span>₹<AnimatedCounter value={calculateEqualSplit()} /></span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Create Order Button */}
        <Button 
          onClick={createGroupOrder}
          disabled={!groupName || acceptedMembers.length < 2 || isCreatingGroup || (splitMethod === 'by-item' && remainingAmount > 0)}
          className="w-full py-6 text-lg"
          size="lg"
        >
          {isCreatingGroup ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
              Creating Group Order...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Create Group Order
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default GroupOrder;