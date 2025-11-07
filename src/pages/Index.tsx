import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";
import { Product } from "@/components/ProductCard";
import { products } from "@/data/products";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const categories = ["Todos", "Mouse Gamer", "Teclado Gamer", "Headset Gamer"];

  const filteredProducts = selectedCategory === "Todos" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative flex items-center justify-center overflow-hidden bg-cover bg-center px-4 py-32 animate-fade-in"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl animate-fade-in-up">
            Logitech G
            <span className="block bg-gaming-gradient bg-clip-text text-transparent animate-glow">
              Gear Collection
            </span>
          </h1>
          <p className="text-xl text-muted-foreground md:text-2xl animate-fade-in-up [animation-delay:200ms]">
            Equipamentos profissionais para gamers de elite
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center animate-fade-in-up [animation-delay:400ms]">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Produtos em Destaque
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Explore nossa coleção de periféricos gaming premium
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/50 scale-105"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${600 + index * 100}ms` }}
            >
              <ProductCard
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Logitech G Showcase. Vitrine demonstrativa de produtos.
          </p>
        </div>
      </footer>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default Index;
