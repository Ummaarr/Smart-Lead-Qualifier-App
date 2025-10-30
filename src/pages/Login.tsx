import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    // Simple validation (no real auth for demo)
    if (email.includes('@')) {
      toast.success('Welcome back!');
      navigate('/dashboard');
    } else {
      toast.error('Please enter a valid email');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-soft flex items-center justify-center p-4 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute inset-0 bg-gradient-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      
      <div className="w-full max-w-md animate-scale-in relative z-10">
        {/* Logo/Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-3xl mb-6 shadow-glow animate-float">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent mb-3">
            Smart Lead Qualifier
          </h1>
          <p className="text-muted-foreground text-lg">
            AI-powered lead scoring & insights
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-strong rounded-3xl shadow-hover p-8 border border-border/50 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground/80">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 bg-background/50 border-border/50 focus:border-primary/50 transition-all"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground/80">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 bg-background/50 border-border/50 focus:border-primary/50 transition-all"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 bg-gradient-primary hover:shadow-glow transition-all duration-300 text-base font-medium"
              size="lg"
            >
              Continue
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Demo mode - enter any valid email to continue
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
