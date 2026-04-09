import { useState } from 'react';
import { PRODUCTS } from '@/constants';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, ShoppingCart, Search, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === 'All' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Our Products</h1>
          <p className="text-muted-foreground">Explore our wide range of premium mobile devices and accessories.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </Button>
        </div>
      </div>

      <Tabs defaultValue="All" className="mb-8" onValueChange={setCategory}>
        <TabsList>
          <TabsTrigger value="All">All Products</TabsTrigger>
          <TabsTrigger value="Smartphones">Smartphones</TabsTrigger>
          <TabsTrigger value="Tablets">Tablets</TabsTrigger>
          <TabsTrigger value="Accessories">Accessories</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
              <Link to={`/products/${product.id}`} className="block relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                {product.isDeal && <Badge variant="destructive" className="absolute top-4 left-4">Deal</Badge>}
                {product.isFeatured && <Badge className="absolute top-4 left-4">Featured</Badge>}
              </Link>
              <CardContent className="p-6 flex-grow">
                <div className="flex items-center gap-1 text-yellow-500 mb-2">
                  <Star className="h-3 w-3 fill-current" />
                  <span className="text-xs font-medium text-foreground">{product.rating}</span>
                  <span className="text-xs text-muted-foreground">({product.reviews})</span>
                </div>
                <Link to={`/products/${product.id}`} className="hover:text-primary transition-colors">
                  <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                </Link>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{product.description}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold text-primary">
                    ${product.isDeal ? product.discountPrice : product.price}
                  </p>
                  {product.isDeal && (
                    <p className="text-sm text-muted-foreground line-through">${product.price}</p>
                  )}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button className="w-full gap-2">
                  <ShoppingCart className="h-4 w-4" /> Add to Cart
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">No products found matching your criteria.</p>
          <Button variant="link" onClick={() => { setSearchQuery(''); setCategory('All'); }}>
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}
