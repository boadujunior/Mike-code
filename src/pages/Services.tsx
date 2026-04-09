import { SERVICES } from '@/constants';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Smartphone, Battery, Database, LockOpen, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const ICON_MAP: Record<string, any> = {
  Smartphone,
  Battery,
  Database,
  LockOpen
};

export default function Services() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Professional Repair Services</h1>
        <p className="text-xl text-muted-foreground">
          Expert solutions for all your mobile device problems. We use genuine parts and offer a 90-day warranty on all repairs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {SERVICES.map((service, index) => {
          const Icon = ICON_MAP[service.icon];
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow group">
                <CardHeader className="text-center">
                  <div className="mx-auto bg-primary/10 p-4 rounded-2xl w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-6">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <div className="text-2xl font-bold text-primary">
                    {service.price}
                  </div>
                  <Button className="w-full">Book Service</Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-muted/30 rounded-3xl p-8 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Why Choose Our Repair Service?</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-primary/10 p-2 rounded-lg h-fit">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Fast Turnaround</h3>
                  <p className="text-muted-foreground text-sm">Most repairs are completed within 60 minutes while you wait.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-primary/10 p-2 rounded-lg h-fit">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">90-Day Warranty</h3>
                  <p className="text-muted-foreground text-sm">We stand behind our work with a comprehensive 90-day warranty on parts and labor.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-primary/10 p-2 rounded-lg h-fit">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Certified Technicians</h3>
                  <p className="text-muted-foreground text-sm">Our team consists of highly trained and certified mobile repair experts.</p>
                </div>
              </div>
            </div>
            <Button size="lg">Schedule a Repair</Button>
          </div>
          <div className="relative">
            <img
              src="https://picsum.photos/seed/repair/800/600"
              alt="Repair Service"
              className="rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
