import { Handle, Position, NodeProps } from '@xyflow/react';
import { Bot, Plus, Lightbulb, Sparkles, GripHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { Button } from '@/components/ui/button';

export function MindMapNode({ id, data, selected }: NodeProps) {
  const { simulateAIAgency, selectNode, updateNodeLabel } = useStore();
  const isAI = data.isAI as boolean;
  const isRoot = data.isRoot as boolean;

  return (
    <div 
      className={cn(
        "relative group min-w-[200px] rounded-2xl border bg-card/80 backdrop-blur-xl shadow-lg transition-all duration-300",
        "hover:shadow-xl hover:-translate-y-1",
        selected ? "ring-2 ring-primary border-primary shadow-primary/20" : "border-border/50",
        isRoot && "border-primary border-2 bg-primary/5",
        isAI && "border-purple-500/50 bg-purple-500/10"
      )}
      onClick={() => selectNode(id)}
    >
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-primary border-2 border-background opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="p-1 border-b border-border/50 flex items-center justify-between bg-muted/30 rounded-t-2xl">
        <div className="p-1.5 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground transition-colors">
          <GripHorizontal className="w-3 h-3" />
        </div>
        <div className="px-2 py-0.5 rounded-full bg-background/50 text-[10px] font-semibold tracking-wider uppercase text-muted-foreground">
          {isRoot ? 'Core' : isAI ? 'AI Generated' : 'Idea'}
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className={cn(
            "p-2 rounded-xl shrink-0 shadow-sm",
            isRoot ? "bg-primary text-primary-foreground" : 
            isAI ? "bg-purple-500 text-white" : 
            "bg-secondary text-secondary-foreground"
          )}>
            {isRoot ? <Lightbulb className="w-4 h-4" /> : 
             isAI ? <Sparkles className="w-4 h-4" /> : 
             <Bot className="w-4 h-4 opacity-50" />}
          </div>
          
          <textarea 
            value={data.label as string}
            onChange={(e) => updateNodeLabel(id, e.target.value)}
            className="flex-1 bg-transparent border-none outline-none font-medium text-sm resize-none overflow-hidden min-h-[40px] focus:ring-1 focus:ring-primary/30 rounded-md px-1 py-1"
            onClick={(e) => e.stopPropagation()}
            placeholder="Enter idea..."
          />
        </div>
      </div>

      <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
        <Button 
          size="icon" 
          variant="secondary" 
          className="w-8 h-8 rounded-full shadow-lg border hover:bg-purple-500 hover:text-white hover:border-purple-600 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            simulateAIAgency(id);
          }}
          title="AI Brainstorm"
        >
          <Sparkles className="w-4 h-4" />
        </Button>
        <Button 
          size="icon" 
          variant="secondary" 
          className="w-8 h-8 rounded-full shadow-lg border hover:bg-primary hover:text-primary-foreground hover:border-primary-foreground transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            useStore.getState().addNode({
              id: `node-${Date.now()}`,
              type: 'mindmap',
              data: { label: 'New Concept', content: '# New Concept\n\nElaborate here...' },
              position: { 
                x: (data.position?.x as number || 0) + 300, 
                y: (data.position?.y as number || 0) + (Math.random() - 0.5) * 150 
              }
            });
          }}
          title="Add Manual Idea"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-primary border-2 border-background opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}