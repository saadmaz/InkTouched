import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Heart } from "lucide-react";

interface ProductCardProps {
  title: string;
  image: string;
  price?: string;
  category: string;
  slug: string;
}

const ProductCard = ({ title, image, price, category, slug }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden border-border/50 shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-2 bg-card">
      {/* Image Container with 4:5 portrait ratio */}
      <div className="relative aspect-[4/5] overflow-hidden bg-cream/30">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-organic"
        />

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <button className="p-3 bg-background/90 backdrop-blur-sm rounded-full shadow-medium transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <Heart className="h-5 w-5 text-primary" />
          </button>
        </div>
      </div>

      <CardContent className="p-5 space-y-3">
        <p className="font-sans text-xs text-muted-foreground uppercase tracking-widest">
          {category}
        </p>
        <h3 className="font-serif text-xl font-medium text-primary leading-tight">
          {title}
        </h3>
        {price && (
          <p className="font-sans text-base font-semibold text-clay">
            {price}
          </p>
        )}
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Link to={`/custom-orders?product=${slug}`} className="w-full">
          <Button
            variant="outline"
            className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 font-sans tracking-wide"
          >
            Customize Now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;

