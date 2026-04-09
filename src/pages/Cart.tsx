import { PRODUCTS } from '@/constants';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function Cart() {
  // Mock cart items
  const cartItems = [
    { ...PRODUCTS[0], quantity: 1 },
    { ...PRODUCTS[2], quantity: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);
  const shipping = 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold tracking-tight mb-12">Shopping Cart</h1>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                >
                  <Card className="border-none shadow-md overflow-hidden">
                    <CardContent className="p-6 flex gap-6">
                      <div className="h-24 w-24 sm:h-32 sm:w-32 shrink-0 rounded-2xl overflow-hidden bg-muted">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-grow flex flex-col justify-between py-1">
                        <div className="flex justify-between gap-4">
                          <div>
                            <h3 className="font-bold text-lg sm:text-xl mb-1">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.category}</p>
                          </div>
                          <p className="font-bold text-lg sm:text-xl text-primary">
                            ${(item.discountPrice || item.price) * item.quantity}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3 bg-muted rounded-full px-3 py-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="font-bold w-4 text-center">{item.quantity}</span>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="flex items-center gap-4 p-6 bg-muted/30 rounded-2xl border border-dashed">
              <Truck className="h-6 w-6 text-primary" />
              <p className="text-sm font-medium">You're eligible for <span className="text-primary font-bold">FREE SHIPPING</span> on this order!</p>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <Card className="border-none shadow-xl sticky top-24">
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold">Order Summary</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-bold text-green-600">FREE</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estimated Tax</span>
                    <span className="font-bold">${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <Button size="lg" className="w-full h-14 text-lg gap-2">
                    Checkout Now <ArrowRight className="h-5 w-5" />
                  </Button>
                  <Link to="/products">
                    <Button variant="outline" size="lg" className="w-full h-14 text-lg">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>

                <div className="flex items-center justify-center gap-4 pt-4 opacity-50 grayscale">
                  <CreditCard className="h-8 w-8" />
                  <ShieldCheck className="h-8 w-8" />
                  <ShoppingBag className="h-8 w-8" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="text-center py-32 space-y-6">
          <div className="bg-muted h-24 w-24 rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Your cart is empty</h2>
            <p className="text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
          </div>
          <Link to="/products">
            <Button size="lg" className="h-14 px-8">Start Shopping</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
