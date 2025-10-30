import { Building2, Mail, TrendingUp, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLeads, Lead } from '@/contexts/LeadContext';
import { toast } from 'sonner';

interface LeadCardProps {
  lead: Lead;
}

const LeadCard = ({ lead }: LeadCardProps) => {
  const { deleteLead } = useLeads();

  const getCategoryColor = (category?: string) => {
    switch (category) {
      case 'High Potential':
        return 'bg-success/20 text-success border-success/30';
      case 'Medium':
        return 'bg-warning/20 text-warning border-warning/30';
      case 'Low':
        return 'bg-muted/50 text-muted-foreground border-border/50';
      default:
        return 'bg-muted/50 text-muted-foreground border-border/50';
    }
  };

  const getScoreGradient = (score?: number) => {
    if (!score) return 'from-muted-foreground to-muted-foreground/50';
    if (score >= 85) return 'from-success to-primary';
    if (score >= 70) return 'from-warning to-secondary';
    return 'from-muted-foreground to-muted-foreground/50';
  };

  const handleDelete = () => {
    deleteLead(lead.id);
    toast.success('Lead deleted');
  };

  return (
    <div className="glass-strong rounded-3xl p-6 border border-border/30 shadow-card hover:shadow-hover transition-all duration-300 group relative overflow-hidden">
      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="flex items-start justify-between gap-4 mb-5 relative z-10">
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold truncate mb-2 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">{lead.name}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 className="w-4 h-4 flex-shrink-0" />
            <span className="truncate font-medium">{lead.company}</span>
          </div>
          {lead.email && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
              <Mail className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{lead.email}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col items-end gap-3 flex-shrink-0">
          {lead.score && (
            <div className="text-right">
              <div className={`text-4xl font-bold bg-gradient-to-br ${getScoreGradient(lead.score)} bg-clip-text text-transparent`}>
                {lead.score}
              </div>
              <div className="text-xs text-muted-foreground flex items-center gap-1 justify-end mt-1">
                <TrendingUp className="w-3 h-3" />
                <span className="font-medium">Score</span>
              </div>
            </div>
          )}
          {lead.category && (
            <span className={`px-4 py-1.5 rounded-full text-xs font-semibold border-2 ${getCategoryColor(lead.category)} shadow-soft`}>
              {lead.category}
            </span>
          )}
        </div>
      </div>

      {lead.summary && (
        <div className="glass-card rounded-2xl p-4 mb-4 border border-border/20 relative z-10">
          <p className="text-sm text-foreground/80 leading-relaxed">
            {lead.summary}
          </p>
        </div>
      )}

      {lead.notes && (
        <div className="mb-4 relative z-10">
          <p className="text-xs text-muted-foreground italic line-clamp-2">
            <span className="font-semibold not-italic">Notes:</span> {lead.notes}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-border/30 relative z-10">
        <span className="text-xs text-muted-foreground font-medium">
          {new Date(lead.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDelete}
          className="text-danger hover:text-danger hover:bg-danger/20 h-9 px-3 rounded-xl hover:scale-105 transition-all"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default LeadCard;
