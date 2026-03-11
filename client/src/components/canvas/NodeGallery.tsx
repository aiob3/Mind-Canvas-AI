import { useStore } from '@/store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { 
  X, 
  BrainCircuit, 
  Activity, 
  GitMerge, 
  AlertCircle,
  HelpCircle,
  Download,
  Send,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  Settings,
  Plus
} from 'lucide-react';

const NODE_CATEGORIES = [
  {
    name: 'Mental Models',
    items: [
      { id: 'strategy', label: 'Strategy', icon: BrainCircuit, color: 'text-blue-500' },
      { id: 'consider', label: 'Consider', icon: Eye, color: 'text-indigo-500' },
      { id: 'ask', label: 'Ask', icon: HelpCircle, color: 'text-purple-500' },
    ]
  },
  {
    name: 'Actions',
    items: [
      { id: 'action', label: 'Action', icon: Activity, color: 'text-green-500' },
      { id: 'get', label: 'Get Content', icon: Download, color: 'text-emerald-500' },
      { id: 'return', label: 'Return', icon: Send, color: 'text-teal-500' },
    ]
  },
  {
    name: 'Logic & Routing',
    items: [
      { id: 'if', label: 'IF Router', icon: GitMerge, color: 'text-orange-500' },
      { id: 'else', label: 'ELSE', icon: GitMerge, color: 'text-orange-400' },
      { id: 'while', label: 'WHILE', icon: GitMerge, color: 'text-amber-500' },
      { id: 'for', label: 'FOR', icon: GitMerge, color: 'text-amber-400' },
    ]
  },
  {
    name: 'Flow & State',
    items: [
      { id: 'await', label: 'Await', icon: Clock, color: 'text-cyan-500' },
      { id: 'true', label: 'True / Yes', icon: CheckCircle2, color: 'text-green-600' },
      { id: 'false', label: 'False / No', icon: XCircle, color: 'text-red-600' },
    ]
  },
  {
    name: 'Status & Debug',
    items: [
      { id: 'error', label: 'Error', icon: AlertCircle, color: 'text-red-500' },
      { id: 'warning', label: 'Warning', icon: AlertCircle, color: 'text-yellow-500' },
      { id: 'verbose', label: 'Verbose', icon: Settings, color: 'text-slate-500' },
      { id: 'debug', label: 'Debug', icon: Settings, color: 'text-slate-400' },
    ]
  }
];

export function NodeGallery() {
  const { isNodeGalleryOpen, toggleNodeGallery, addSpecificNode } = useStore();

  if (!isNodeGalleryOpen) return null;

  return (
    <div className="w-80 h-full bg-card/95 backdrop-blur-xl border-r border-border shadow-2xl flex flex-col z-20 transition-all duration-300 ease-in-out">
      <div className="h-14 flex items-center justify-between px-4 border-b border-border/50 shrink-0">
        <h2 className="font-semibold text-sm tracking-tight flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-primary" />
          Mindset Templates
        </h2>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={toggleNodeGallery}>
          <X className="w-4 h-4" />
        </Button>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
              Enrich your context with specialized agent mental models. Select a template to add it to your workflow.
            </p>
            <Button 
              className="w-full justify-start gap-2 shadow-sm" 
              variant="default"
              onClick={() => addSpecificNode('custom', 'Custom Node', 'text-primary')}
            >
              <Plus className="w-4 h-4" />
              Create Custom Node
            </Button>
          </div>

          {NODE_CATEGORIES.map((category) => (
            <div key={category.name} className="space-y-2">
              <h3 className="text-[10px] font-bold tracking-wider uppercase text-muted-foreground">
                {category.name}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {category.items.map((item) => (
                  <Button
                    key={item.id}
                    variant="outline"
                    className="h-auto py-2.5 px-3 flex flex-col items-start gap-1.5 justify-start bg-background/50 hover:bg-muted/50 border-border/50 shadow-sm"
                    onClick={() => addSpecificNode(item.id, item.label, item.color)}
                  >
                    <item.icon className={cn("w-4 h-4", item.color)} />
                    <span className="text-xs font-medium">{item.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
