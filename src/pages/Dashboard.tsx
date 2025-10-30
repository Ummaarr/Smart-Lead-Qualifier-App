import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus, Sparkles, TrendingUp, Filter, LogOut } from 'lucide-react';
import { useLeads } from '@/contexts/LeadContext';
import LeadCard from '@/components/LeadCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Dashboard = () => {
  const navigate = useNavigate();
  const { leads } = useLeads();
  const [filter, setFilter] = useState<string>('all');

  const filteredLeads = leads.filter(lead => {
    if (filter === 'all') return true;
    return lead.category === filter;
  });

  const avgScore = leads.length > 0
    ? Math.round(leads.reduce((acc, lead) => acc + (lead.score || 0), 0) / leads.length)
    : 0;

  const highPotentialCount = leads.filter(l => l.category === 'High Potential').length;

  return (
    <div className="min-h-screen bg-gradient-soft relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute inset-0 bg-gradient-glow pointer-events-none" />
      
      {/* Header */}
      <div className="glass-strong border-b border-border/30 shadow-soft sticky top-0 z-10 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-4 py-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Lead Dashboard
              </h1>
              <p className="text-sm text-muted-foreground mt-1">AI-powered lead insights</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/')}
              className="rounded-full hover:bg-primary/10 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="glass-card rounded-2xl p-4 border border-border/30 shadow-soft hover:shadow-hover transition-all duration-300 group">
              <div className="text-3xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform">{leads.length}</div>
              <div className="text-xs text-muted-foreground mt-1 font-medium">Total Leads</div>
            </div>
            <div className="glass-card rounded-2xl p-4 border border-border/30 shadow-soft hover:shadow-hover transition-all duration-300 group">
              <div className="text-3xl font-bold bg-gradient-to-br from-success to-primary bg-clip-text text-transparent group-hover:scale-110 transition-transform">{highPotentialCount}</div>
              <div className="text-xs text-muted-foreground mt-1 font-medium">High Potential</div>
            </div>
            <div className="glass-card rounded-2xl p-4 border border-border/30 shadow-soft hover:shadow-hover transition-all duration-300 group">
              <div className="text-3xl font-bold bg-gradient-to-br from-secondary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform">{avgScore}</div>
              <div className="text-xs text-muted-foreground mt-1 font-medium">Avg Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        {/* Actions Bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-44 h-12 glass-card border-border/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glass-strong border-border/30">
                <SelectItem value="all">All Leads</SelectItem>
                <SelectItem value="High Potential">High Potential</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={() => navigate('/add-lead')}
            className="bg-gradient-primary hover:shadow-glow transition-all duration-300 h-12 px-6"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Lead
          </Button>
        </div>

        {/* Leads List */}
        {filteredLeads.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-3xl mb-6 shadow-glow animate-float">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-3">No leads yet</h3>
            <p className="text-muted-foreground mb-8 text-lg">
              Start by adding your first lead for AI analysis
            </p>
            <Button
              onClick={() => navigate('/add-lead')}
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 h-14 px-8"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Your First Lead
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredLeads.map((lead, index) => (
              <div
                key={lead.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <LeadCard lead={lead} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
