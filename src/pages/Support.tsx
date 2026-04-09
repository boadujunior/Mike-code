import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HelpCircle, Truck, RotateCcw, CreditCard, ShieldCheck, MessageSquare } from 'lucide-react';

const FAQS = [
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for all unused and unopened products. If you're not satisfied with your purchase, you can return it for a full refund or exchange."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary depending on the destination."
  },
  {
    question: "How long does a typical repair take?",
    answer: "Most common repairs, like screen or battery replacements, are completed within 60 minutes. More complex issues may take 24-48 hours."
  },
  {
    question: "Is there a warranty on repairs?",
    answer: "Yes, all our repairs come with a 90-day warranty covering both parts and labor. If the issue persists, we'll fix it for free."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, Mastercard, AMEX), PayPal, Apple Pay, and Google Pay."
  }
];

export default function Support() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">How Can We Help?</h1>
        <p className="text-xl text-muted-foreground">
          Find answers to common questions, learn about our policies, or get in touch with our support team.
        </p>
      </div>

      {/* Support Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          { icon: Truck, title: 'Shipping & Delivery', desc: 'Track your order and learn about delivery times.' },
          { icon: RotateCcw, title: 'Returns & Refunds', desc: 'Easy returns and quick refund processing.' },
          { icon: CreditCard, title: 'Payment Options', desc: 'Secure payment methods and billing info.' },
          { icon: ShieldCheck, title: 'Warranty Info', desc: 'Learn about our comprehensive product warranties.' },
          { icon: HelpCircle, title: 'Product Support', desc: 'Technical help and setup guides for your devices.' },
          { icon: MessageSquare, title: 'Contact Support', desc: 'Talk to our friendly support team directly.' },
        ].map((item, i) => (
          <Card key={i} className="border-none shadow-md hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="p-8 text-center space-y-4">
              <div className="mx-auto bg-primary/10 p-4 rounded-2xl w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <item.icon className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQs */}
      <div className="max-w-3xl mx-auto mb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Still Need Help? */}
      <div className="bg-muted/30 rounded-3xl p-12 text-center space-y-6">
        <h2 className="text-3xl font-bold">Still Need Help?</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          If you couldn't find the answer you were looking for, our support team is available 24/7 to assist you.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="h-14 px-8 text-lg">Live Chat</Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg">Submit a Ticket</Button>
        </div>
      </div>
    </div>
  );
}
