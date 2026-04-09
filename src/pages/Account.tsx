import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { User, Package, Heart, Settings, LogOut, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';

export default function Account() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-20 flex items-center justify-center min-h-[70vh]">
        <Card className="w-full max-w-md border-none shadow-2xl overflow-hidden">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="w-full rounded-none h-14 bg-muted/50">
              <TabsTrigger value="login" className="flex-1 h-full data-[state=active]:bg-background">Login</TabsTrigger>
              <TabsTrigger value="register" className="flex-1 h-full data-[state=active]:bg-background">Register</TabsTrigger>
            </TabsList>
            <TabsContent value="login" className="p-8 space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold">Welcome Back</h2>
                <p className="text-sm text-muted-foreground">Enter your credentials to access your account.</p>
              </div>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="name@example.com" className="pl-10" type="email" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium">Password</label>
                    <Button variant="link" className="h-auto p-0 text-xs">Forgot password?</Button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      className="pl-10 pr-10"
                      placeholder="••••••••"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 text-lg">Login</Button>
              </form>
            </TabsContent>
            <TabsContent value="register" className="p-8 space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold">Create Account</h2>
                <p className="text-sm text-muted-foreground">Join Phonix for exclusive deals and faster checkout.</p>
              </div>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <Input placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input placeholder="name@example.com" type="email" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input type="password" placeholder="••••••••" required />
                </div>
                <Button type="submit" className="w-full h-12 text-lg">Create Account</Button>
              </form>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          <div className="p-6 bg-primary/5 rounded-2xl mb-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
              JD
            </div>
            <div>
              <h3 className="font-bold">John Doe</h3>
              <p className="text-xs text-muted-foreground">Customer since 2023</p>
            </div>
          </div>
          {[
            { icon: User, label: 'Profile Info', active: true },
            { icon: Package, label: 'Order History' },
            { icon: Heart, label: 'Wishlist' },
            { icon: Settings, label: 'Settings' },
          ].map((item) => (
            <Button
              key={item.label}
              variant={item.active ? "secondary" : "ghost"}
              className="w-full justify-start gap-3 h-12 text-base font-medium"
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Button>
          ))}
          <Separator className="my-4" />
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 h-12 text-base font-medium text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => setIsLoggedIn(false)}
          >
            <LogOut className="h-5 w-5" />
            Logout
          </Button>
        </aside>

        {/* Content */}
        <div className="flex-grow space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { label: 'Total Orders', value: '12' },
              { label: 'Wishlist Items', value: '5' },
              { label: 'Reward Points', value: '450' },
            ].map((stat) => (
              <Card key={stat.label} className="border-none shadow-md">
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your profile details and contact information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name</label>
                  <Input defaultValue="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <Input defaultValue="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input defaultValue="john@example.com" type="email" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <Input defaultValue="+1 (555) 123-4567" type="tel" />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>You have 3 active orders.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                        <Package className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-bold">Order #PHX-1234{i}</p>
                        <p className="text-xs text-muted-foreground">March {10 + i}, 2024 • 2 items</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">$1,249.00</p>
                      <Badge variant="secondary" className="text-[10px] uppercase">Processing</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="link" className="w-full mt-4">View All Orders</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
