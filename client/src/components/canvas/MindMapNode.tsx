import { Handle, Position, NodeProps, NodeToolbar } from '@xyflow/react';
import { Bot, Plus, Lightbulb, Sparkles, GripHorizontal, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { Button } from '@/components/ui/button';

export function MindMapNode({ id, data, selected }: NodeProps) {
  const { addChildNode, selectNode, updateNodeLabel, deleteNode } = useStore();
  const isAI = data.isAI as boolean;
  const isRoot = data.isRoot as boolean;

  return (
    <>
      <NodeToolbar 
        isVisible={selected} 
        position={Position.Top} 
        className="flex gap-2 items-center mb-3 transition-none"
      >
        {!isRoot && (
          <Button 
            size="sm" 
            variant="secondary" 
            className="h-8 w-8 rounded-full shadow-xl border border-border/50 bg-card/95 backdrop-blur text-destructive hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-all p-0 flex items-center justify-center cursor-pointer mr-2"
            onClick={(e) => {
              e.stopPropagation();
              deleteNode(id);
            }}
            title="Delete Node"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        )}
        <Button 
          size="sm" 
          variant="secondary" 
          className="h-8 rounded-full shadow-xl border border-border/50 bg-card/95 backdrop-blur text-foreground hover:bg-purple-500 hover:text-white hover:border-purple-600 transition-all gap-1.5 px-3 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            addChildNode(id, true);
          }}
          title="AI Brainstorm"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-500 group-hover:text-white" />
          <span className="text-xs font-semibold">Brainstorm</span>
        </Button>
        <Button 
          size="sm" 
          variant="secondary" 
          className="h-8 rounded-full shadow-xl border border-border/50 bg-card/95 backdrop-blur text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all gap-1.5 px-3 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            addChildNode(id, false);
          }}
          title="Add Manual Idea"
        >
          <Plus className="w-3.5 h-3.5 text-primary group-hover:text-primary-foreground" />
          <span className="text-xs font-semibold">Add Idea</span>
        </Button>
      </NodeToolbar>

      <div 
        className={cn(
          "relative group min-w-[240px] rounded-2xl border bg-card/95 backdrop-blur-xl shadow-sm transition-[border-color,box-shadow] duration-200 cursor-pointer",
          selected ? "ring-2 ring-primary border-primary shadow-primary/20 z-50" : "border-border/60 hover:shadow-md hover:border-primary/40",
          isRoot && "border-primary/80 border-2 bg-primary/5",
          isAI && "border-purple-500/40 bg-purple-500/5"
        )}
        onClick={() => selectNode(id)}
      >
        <Handle 
          type="target" 
          id="left"
          position={Position.Left} 
          className={cn(
            "w-4 h-4 -ml-2 rounded-full border-2 border-background transition-all hover:scale-125 cursor-crosshair z-20",
            selected ? "opacity-100 bg-primary" : "opacity-30 group-hover:opacity-100 bg-muted-foreground",
            isAI && selected && "bg-purple-500"
          )} 
        />
        
        <div className="p-1.5 border-b border-border/40 flex items-center justify-between bg-muted/20 rounded-t-2xl">
          <div className="p-1 cursor-grab active:cursor-grabbing text-muted-foreground/50 hover:text-foreground transition-colors drag-handle">
            <GripHorizontal className="w-4 h-4 pointer-events-none" />
          </div>
          <div className="px-2.5 py-0.5 rounded-full bg-background/80 text-[10px] font-bold tracking-wider uppercase text-muted-foreground shadow-sm border border-border/50">
            {isRoot ? 'Core Concept' : isAI ? 'AI Generated' : 'Idea'}
          </div>
        </div>

        <div className="p-4 flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <div className={cn(
              "p-2.5 rounded-xl shrink-0 shadow-sm transition-transform duration-300",
              selected && "scale-110",
              isRoot ? "bg-primary text-primary-foreground shadow-primary/30" : 
              isAI ? "bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-purple-500/30" : 
              "bg-secondary text-secondary-foreground border border-border/50"
            )}>
              {isRoot ? <Lightbulb className="w-5 h-5" /> : 
               isAI ? <Sparkles className="w-5 h-5" /> : 
               <Bot className="w-5 h-5 opacity-70" />}
            </div>
            
            <textarea 
              value={data.label as string}
              onChange={(e) => updateNodeLabel(id, e.target.value)}
              className="flex-1 bg-transparent border-none outline-none font-semibold text-sm resize-none overflow-hidden min-h-[40px] focus:ring-0 rounded-md px-1 py-1 transition-all placeholder:text-muted-foreground/40 nodrag cursor-text"
              onClick={(e) => e.stopPropagation()}
              placeholder="Type your idea..."
            />
          </div>
        </div>

        <Handle 
          type="source" 
          id="right"
          position={Position.Right} 
          className={cn(
            "w-4 h-4 -mr-2 rounded-full border-2 border-background transition-all hover:scale-125 cursor-crosshair z-20",
            selected ? "opacity-100 bg-primary" : "opacity-30 group-hover:opacity-100 bg-muted-foreground",
            isAI && selected && "bg-purple-500"
          )} 
        />
      </div>
    </>
  );
}