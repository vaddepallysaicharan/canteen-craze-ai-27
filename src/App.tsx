import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext";
import { CartProvider } from "./context/CartContext";
import { OrderProvider } from "./context/OrderContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import Index from "./pages/Index";
import StudentLogin from "./pages/StudentLogin";
import VendorLogin from "./pages/VendorLogin";
import StudentDashboard from "./pages/StudentDashboard";
import VendorDashboard from "./pages/VendorDashboard";
import CategoryPage from "./pages/CategoryPage";
import CartPage from "./pages/CartPage";
import OrderTracking from "./pages/OrderTracking";
import NutritionDashboard from "./pages/NutritionDashboard";
import GroupOrder from "./pages/GroupOrder";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <FavoritesProvider>
        <CartProvider>
          <OrderProvider>
            <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/student-login" element={<StudentLogin />} />
                <Route path="/vendor-login" element={<VendorLogin />} />
                <Route path="/student-dashboard" element={<StudentDashboard />} />
                <Route path="/vendor-dashboard" element={<VendorDashboard />} />
                <Route path="/category/:category" element={<CategoryPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/group-order" element={<GroupOrder />} />
                <Route path="/order-tracking" element={<OrderTracking />} />
                <Route path="/nutrition" element={<NutritionDashboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </OrderProvider>
      </CartProvider>
      </FavoritesProvider>
    </UserProvider>
  </QueryClientProvider>
);

export default App;
