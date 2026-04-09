import { TEAM } from '@/constants';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Users, History, Target } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
        <h1 className="text-5xl font-bold tracking-tight">Our Story</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Phonix was founded with a simple mission: to provide high-quality mobile solutions that empower people to stay connected in an increasingly digital world.
        </p>
      </div>

      {/* Stats/Values */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        {[
          { icon: History, label: 'Founded', value: '2010', desc: 'Over a decade of excellence' },
          { icon: Users, label: 'Customers', value: '50k+', desc: 'Happy customers worldwide' },
          { icon: Award, label: 'Awards', value: '15+', desc: 'Industry recognition' },
          { icon: Target, label: 'Accuracy', value: '99%', desc: 'Repair success rate' },
        ].map((stat, i) => (
          <Card key={i} className="text-center border-none shadow-md bg-muted/30">
            <CardContent className="pt-8">
              <stat.icon className="h-8 w-8 text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm font-semibold uppercase tracking-wider mb-2">{stat.label}</div>
              <p className="text-xs text-muted-foreground">{stat.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              To be the most trusted provider of mobile technology and repair services, delivering exceptional value and expertise to our community. We believe that technology should be accessible, reliable, and sustainable.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              To redefine the mobile retail and repair experience through innovation, transparency, and a relentless focus on customer satisfaction. We aim to lead the industry in sustainable tech practices.
            </p>
          </div>
        </div>
        <div className="relative">
          <img
            src="https://picsum.photos/seed/about-team/800/600"
            alt="Our Team"
            className="rounded-3xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Team Section */}
      <div className="space-y-12 mb-24">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold">Meet the Experts</h2>
          <p className="text-muted-foreground">The passionate people behind Phonix.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {TEAM.map((member) => (
            <Card key={member.id} className="overflow-hidden border-none shadow-lg group">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-4">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed italic">
                  "{member.bio}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Awards */}
      <div className="bg-primary text-primary-foreground rounded-3xl p-12 text-center space-y-8">
        <h2 className="text-3xl font-bold">Recognized for Excellence</h2>
        <div className="flex flex-wrap justify-center gap-12 opacity-80">
          {['Tech Choice 2023', 'Best Repair Shop 2022', 'Innovation Award', 'Customer First 2021'].map((award, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <Award className="h-12 w-12" />
              <span className="font-medium">{award}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
