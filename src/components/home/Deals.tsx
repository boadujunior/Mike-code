import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/constants';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Timer } from 'lucide-react';

export function Deals() {
  const deals = PRODUCTS.filter(p => p.isDeal);

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg">
            <Timer className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Flash Deals</h2>
            <p className="text-muted-foreground">Limited time offers you don't want to miss.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {deals.map((product) => (
            <Card key={product.id} className="overflow-hidden border-none shadow-lg">
              <CardContent className="p-0 flex flex-col sm:flex-row">
                <div className="sm:w-1/2 aspect-square sm:aspect-auto overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="sm:w-1/2 p-8 flex flex-col justify-center space-y-4">
                  <Badge variant="destructive" className="w-fit">Save ${product.price - (product.discountPrice || 0)}</Badge>
                  <h3 className="text-2xl font-bold">{product.name}</h3>
                  <p className="text-muted-foreground text-sm">{product.description}</p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-primary">${product.discountPrice}</span>
                    <span className="text-lg text-muted-foreground line-through">${product.price}</span>
                  </div>
                  <Button size="lg" className="w-full">Grab Deal Now</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
