import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { mockMenuItems } from "@/data/mockData";
import { Send, Bot, User } from "lucide-react";

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

export const ChatBot = ({ isOpen, onClose }: ChatBotProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      content: "Hi! I'm your AI food assistant 🤖 I can help you find healthy options, suggest combos, warn about allergens, or answer questions about our menu. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const quickActions = [
    "Show healthy lunch options",
    "Suggest combos for biryani",
    "What are low calorie desserts?",
    "Check allergens in pizza",
    "What's today's special?"
  ];

  const handleSendMessage = (message?: string) => {
    const messageText = message || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Generate AI response based on the message
    setTimeout(() => {
      const botResponse = generateBotResponse(messageText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        content: botResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('healthy') || lowerMessage.includes('low calorie')) {
      const healthyItems = mockMenuItems.filter(item => 
        item.tags.includes('Low-Cal') || item.tags.includes('Healthy')
      );
      return `🥗 Here are some healthy options:\n\n${healthyItems.map(item => 
        `• ${item.name} - ₹${item.price} (${item.calories} kcal)`
      ).join('\n')}\n\nThese dishes are nutritious and lower in calories!`;
    }

    if (lowerMessage.includes('combo') || lowerMessage.includes('biryani')) {
      return `🍛 Great choice! For Biryani, I recommend:\n\n• Biryani + Cold Coffee combo (Save 5% - ₹155 instead of ₹170)\n• Add a side of Gulab Jamun for the perfect meal\n\nWould you like me to add this combo to your cart?`;
    }

    if (lowerMessage.includes('allergen') || lowerMessage.includes('pizza')) {
      const pizza = mockMenuItems.find(item => item.name.includes('Pizza'));
      return `⚠️ Pizza allergen information:\n\n• Contains: ${pizza?.allergens?.join(', ')}\n• Safe for: Vegetarians\n• Spice Level: Low\n\nPlease let me know if you have any specific allergies I should check for!`;
    }

    if (lowerMessage.includes('dessert') || lowerMessage.includes('sweet')) {
      const desserts = mockMenuItems.filter(item => item.category === 'desserts');
      return `🍰 Our delicious desserts:\n\n${desserts.map(item => 
        `• ${item.name} - ₹${item.price} (${item.calories} kcal)`
      ).join('\n')}\n\nI recommend Gulab Jamun - it's our most popular dessert! 😋`;
    }

    if (lowerMessage.includes('special') || lowerMessage.includes('today')) {
      return `🌟 Today's specials:\n\n• FIRST 10 ORDERS: 15% OFF (3 orders remaining!)\n• Biryani + Cold Coffee combo\n• Pizza + Gulab Jamun combo\n\nDon't miss out on the first-order discount!`;
    }

    if (lowerMessage.includes('spicy') || lowerMessage.includes('spice')) {
      const spicyItems = mockMenuItems.filter(item => item.tags.includes('Spicy'));
      return `🌶️ Spicy food lovers, here you go:\n\n${spicyItems.map(item => 
        `• ${item.name} - ${item.spiceLevel} spice level`
      ).join('\n')}\n\nYou can always customize the spice level when ordering!`;
    }

    // Default responses
    const responses = [
      "I'd be happy to help! Could you tell me more about what you're looking for?",
      "That's interesting! Are you looking for specific dietary requirements or just browsing?",
      "Let me help you find the perfect meal. What type of cuisine are you in the mood for?",
      "Great question! I can suggest dishes based on your preferences. What sounds good today?"
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Bot className="w-6 h-6 text-primary" />
            <span>AI Food Assistant</span>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 flex flex-col space-y-4">
          {/* Quick Actions */}
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Quick actions:</p>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="cursor-pointer hover:bg-primary hover:text-white transition-colors"
                  onClick={() => handleSendMessage(action)}
                >
                  {action}
                </Badge>
              ))}
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 h-80 border rounded-lg p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`flex items-start space-x-2 max-w-[80%] ${
                      message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        message.sender === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      {message.sender === 'user' ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>
                    <div
                      className={`rounded-lg p-3 ${
                        message.sender === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="flex space-x-2">
            <Input
              placeholder="Ask me anything about the menu..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSendMessage();
                }
              }}
              className="flex-1"
            />
            <Button onClick={() => handleSendMessage()} size="icon">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};