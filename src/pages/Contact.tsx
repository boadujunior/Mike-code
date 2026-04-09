import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Get in Touch</h1>
        <p className="text-xl text-muted-foreground">
          Have a question or need a repair quote? We're here to help. Reach out to us through any of the channels below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-md bg-primary text-primary-foreground">
            <CardContent className="p-8 space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Call Us</h3>
                  <p className="text-primary-foreground/80">+1 (555) 123-4567</p>
                  <p className="text-sm text-primary-foreground/60">Mon-Sat: 9am - 8pm</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Email Us</h3>
                  <p className="text-primary-foreground/80">support@phonix.com</p>
                  <p className="text-sm text-primary-foreground/60">We reply within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Visit Us</h3>
                  <p className="text-primary-foreground/80">123 Tech Avenue</p>
                  <p className="text-sm text-primary-foreground/60">Silicon Valley, CA 94025</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardContent className="p-8 space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" /> Store Hours
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="font-medium">10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="font-medium text-destructive">Closed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card className="border-none shadow-xl h-full">
            <CardContent className="p-8 lg:p-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <Input placeholder="john@example.com" type="email" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input placeholder="+1 (555) 000-0000" type="tel" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Subject</label>
                    <Input placeholder="Repair Quote / Inquiry" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <textarea
                    className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="How can we help you today?"
                    required
                  />
                </div>
                <Button size="lg" className="w-full gap-2 h-14 text-lg">
                  <Send className="h-5 w-5" /> Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="rounded-3xl overflow-hidden h-[400px] relative bg-muted group">
        <img
          src="https://picsum.photos/seed/map/1200/400"
          alt="Store Location Map"
          className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-background/80 backdrop-blur p-6 rounded-2xl shadow-xl border text-center space-y-2">
            <MapPin className="h-10 w-10 text-primary mx-auto" />
            <h3 className="font-bold text-lg">Find Us Here</h3>
            <p className="text-sm text-muted-foreground">123 Tech Avenue, Silicon Valley</p>
            <Button variant="link" className="h-auto p-0">Open in Google Maps</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
