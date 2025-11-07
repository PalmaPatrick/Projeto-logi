import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";
import { Product } from "@/components/ProductCard";
import { products } from "@/data/products";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative flex items-center justify-center overflow-hidden bg-cover bg-center px-4 py-32"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl">
            Logitech G
            <span className="block bg-gaming-gradient bg-clip-text text-transparent">
              Gear Collection
            </span>
          </h1>
          <p className="text-xl text-muted-foreground md:text-2xl">
            Equipamentos profissionais para gamers de elite
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Produtos em Destaque
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore nossa coleção de periféricos gaming premium
          </p>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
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
