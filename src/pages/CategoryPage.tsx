import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { mockMenuItems } from "@/data/mockData";
import { EnhancedFoodCard } from "@/components/EnhancedFoodCard";
import { DishDetailModal } from "@/components/DishDetailModal";
import { useState } from "react";

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState(null);

  const categoryItems = mockMenuItems.filter(item => item.category === category);

  return (
    <>
      <div className="min-h-screen bg-background">
        <header className="bg-white border-b p-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => navigate('/student-dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold capitalize">{category}</h1>
          </div>
        </header>

        <div className="container mx-auto p-6">
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categoryItems.map((item) => (
              <EnhancedFoodCard
                key={item.id}
                item={item}
                onViewDetails={setSelectedItem}
                showQuickAdd={true}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedItem && (
        <DishDetailModal
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          dish={selectedItem}
        />
      )}
    </>
  );
};

export default CategoryPage;