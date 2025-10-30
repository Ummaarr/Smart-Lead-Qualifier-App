import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useLeads } from '@/contexts/LeadContext';

const Home = () => {
  const navigate = useNavigate();
  const { addLead } = useLeads();
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.company) {
      toast.error('Please fill in name and company');
      return;
    }

    setIsAnalyzing(true);

    // Simulate AI analysis (will be replaced with real AI call)
    setTimeout(() => {
      const score = Math.floor(Math.random() * 40) + 60; // 60-100 for demo
      const category = score >= 85 ? 'High Potential' : score >= 70 ? 'Medium' : 'Low';
      
      const newLead = {
        id: Date.now().toString(),
        ...formData,
        score,
        category: category as 'High Potential' | 'Medium' | 'Low',
        summary: `${formData.company} shows ${category.toLowerCase()} interest based on initial analysis. ${score >= 85 ? 'Strong fit for immediate follow-up.' : score >= 70 ? 'Moderate fit, consider nurturing.' : 'Low priority, monitor for changes.'}`,
        createdAt: new Date()
      };

      addLead(newLead);
      setIsAnalyzing(false);
      toast.success('Lead analyzed successfully!');
      
      // Reset form
      setFormData({ name: '', company: '', email: '', notes: '' });
      
      // Navigate to dashboard
      setTimeout(() => navigate('/dashboard'), 500);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-soft relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute inset-0 bg-gradient-glow pointer-events-none" />
      
      {/* Header */}
      <div className="glass-strong border-b border-border/30 shadow-soft sticky top-0 z-10 backdrop-blur-xl">
        <div className="max-w-2xl mx-auto px-4 py-5 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/dashboard')}
            className="rounded-full hover:bg-primary/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Add New Lead</h1>
            <p className="text-sm text-muted-foreground">AI will analyze and score this lead</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-4 py-8 relative z-10">
        <div className="glass-strong rounded-3xl shadow-hover p-6 md:p-10 border border-border/30 animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground/80">Contact Name *</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-14 bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                disabled={isAnalyzing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company" className="text-foreground/80">Company *</Label>
              <Input
                id="company"
                placeholder="Acme Corp"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="h-14 bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                disabled={isAnalyzing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground/80">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@acme.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-14 bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                disabled={isAnalyzing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes" className="text-foreground/80">Notes</Label>
              <Textarea
                id="notes"
                placeholder="Any relevant information about this lead..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="min-h-36 resize-none bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                disabled={isAnalyzing}
              />
            </div>

            <Button
              type="submit"
              className="w-full h-16 bg-gradient-primary hover:shadow-glow transition-all duration-300 text-base font-medium"
              size="lg"
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6 mr-2" />
                  Analyze Lead
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Loading State */}
        {isAnalyzing && (
          <div className="mt-6 glass-card rounded-2xl p-5 border border-primary/30 animate-pulse-glow shadow-glow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-soft">
                <Sparkles className="w-6 h-6 text-white animate-pulse" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-base">AI Analysis in Progress</p>
                <p className="text-sm text-muted-foreground">Scoring lead potential and generating insights...</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
