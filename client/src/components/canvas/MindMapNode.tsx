import { Handle, Position, NodeProps } from '@xyflow/react';
import { Bot, Plus, Lightbulb, Sparkles, GripHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { Button } from '@/components/ui/button';

export function MindMapNode({ id, data, selected }: NodeProps) {
  const { addChildNode, selectNode, updateNodeLabel } = useStore();
  const isAI = data.isAI as boolean;
  const isRoot = data.isRoot as boolean;

  return (
    <div 
      className={cn(
        "relative group min-w-[220px] rounded-2xl border bg-card/90 backdrop-blur-xl shadow-lg transition-all duration-300",
        "hover:shadow-xl hover:-translate-y-1",
        selected ? "ring-2 ring-primary border-primary shadow-primary/20" : "border-border/60",
        isRoot && "border-primary border-2 bg-primary/5",
        isAI && "border-purple-500/50 bg-purple-500/10"
      )}
      onClick={() => selectNode(id)}
    >
      <Handle 
        type="target" 
        position={Position.Left} 
        className={cn(
          "w-4 h-4 -ml-2 rounded-full border-2 border-background transition-opacity",
          !selected && "opacity-0 group-hover:opacity-100",
          isAI ? "bg-purple-500" : "bg-primary"
        )} 
      />
      
      <div className="p-1.5 border-b border-border/50 flex items-center justify-between bg-muted/30 rounded-t-2xl">
        <div className="p-1 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground transition-colors">
          <GripHorizontal className="w-4 h-4" />
        </div>
        <div className="px-2 py-0.5 rounded-full bg-background/80 text-[10px] font-bold tracking-wider uppercase text-muted-foreground shadow-sm">
          {isRoot ? 'Core Concept' : isAI ? 'AI Generated' : 'Idea'}
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className={cn(
            "p-2.5 rounded-xl shrink-0 shadow-sm transition-transform group-hover:scale-110",
            isRoot ? "bg-primary text-primary-foreground shadow-primary/30" : 
            isAI ? "bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-purple-500/30" : 
            "bg-secondary text-secondary-foreground"
          )}>
            {isRoot ? <Lightbulb className="w-5 h-5" /> : 
             isAI ? <Sparkles className="w-5 h-5" /> : 
             <Bot className="w-5 h-5 opacity-70" />}
          </div>
          
          <textarea 
            value={data.label as string}
            onChange={(e) => updateNodeLabel(id, e.target.value)}
            className="flex-1 bg-transparent border-none outline-none font-semibold text-sm resize-none overflow-hidden min-h-[40px] focus:ring-2 focus:ring-primary/30 rounded-md px-2 py-1 transition-all placeholder:text-muted-foreground/50"
            onClick={(e) => e.stopPropagation()}
            placeholder="Type your idea..."
          />
        </div>
      </div>

      <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 flex flex-row gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-10 pointer-events-none group-hover:pointer-events-auto">
        <Button 
          size="icon" 
          variant="secondary" 
          className="w-10 h-10 rounded-full shadow-xl border-2 border-background bg-purple-500 text-white hover:bg-purple-600 hover:scale-110 transition-all"
          onClick={(e) => {
            e.stopPropagation();
            addChildNode(id, true);
          }}
          title="AI Brainstorm"
        >
          <Sparkles className="w-5 h-5" />
        </Button>
        <Button 
          size="icon" 
          variant="secondary" 
          className="w-10 h-10 rounded-full shadow-xl border-2 border-background bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-110 transition-all"
          onClick={(e) => {
            e.stopPropagation();
            addChildNode(id, false);
          }}
          title="Add Manual Idea"
        >
          <Plus className="w-5 h-5" />
        </Button>
      </div>
      
      <Handle 
        type="source" 
        position={Position.Right} 
        className={cn(
          "w-4 h-4 -mr-2 rounded-full border-2 border-background transition-opacity",
          !selected && "opacity-0 group-hover:opacity-100",
          isAI ? "bg-purple-500" : "bg-primary"
        )} 
      />
    </div>
  );
}