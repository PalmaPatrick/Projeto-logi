import { Card } from "@/components/ui/card";

export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  description: string;
  specs: string[];
}

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export const ProductCard = ({ product, onClick }: ProductCardProps) => {
  return (
    <Card 
      className="group cursor-pointer overflow-hidden border-border bg-card transition-all duration-300 hover:scale-[1.02] hover:border-primary hover:shadow-xl hover:shadow-primary/20"
      onClick={onClick}
    >
      <div className="aspect-square overflow-hidden bg-secondary">
        <img 
          src={product.image} 
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-primary mb-2">
          {product.category}
        </p>
        <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-2xl font-bold text-primary">
          R$ {product.price}
        </p>
      </div>
    </Card>
  );
};
