import { Handle, Position, NodeProps, useViewport } from '@xyflow/react';
import { Bot, Plus, Lightbulb, Sparkles, GripHorizontal, Trash2, User, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { Button } from '@/components/ui/button';

const getTeamColor = (team: string) => {
  switch (team) {
    case 'Core Platform': return 'border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400';
    case 'Growth': return 'border-green-500/40 bg-green-500/10 text-green-600 dark:text-green-400';
    case 'Data & AI': return 'border-purple-500/40 bg-purple-500/10 text-purple-600 dark:text-purple-400';
    case 'Internal Tools': return 'border-orange-500/40 bg-orange-500/10 text-orange-600 dark:text-orange-400';
    case 'Client Success': return 'border-pink-500/40 bg-pink-500/10 text-pink-600 dark:text-pink-400';
    case 'Innovation Labs': return 'border-cyan-500/40 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400';
    default: return 'border-border/40 bg-muted/20 text-muted-foreground';
  }
};

export function MindMapNode({ id, data, selected }: NodeProps) {
  const { addChildNode, selectNode, updateNodeLabel, deleteNode } = useStore();
  const { zoom } = useViewport();
  const isAI = data.isAI as boolean;
  const isRoot = data.isRoot as boolean;
  
  const agentName = data.agentName as string;
  const persona = data.persona as string;
  const teamUnit = data.teamUnit as string;
  const role = data.role as string;
  const skillLevel = data.skillLevel as string;

  // Keep floating buttons and connection points readable when zoomed out
  // This scales them up inversely to the zoom level so they remain clickable
  const uiScale = Math.max(1, 1 / zoom);

  const teamStyles = teamUnit ? getTeamColor(teamUnit) : 'border-border/40 bg-muted/20';

  return (
    <>
      <div 
        className={cn(
          "relative group min-w-[260px] rounded-2xl border bg-card/95 backdrop-blur-xl shadow-sm transition-[border-color,box-shadow] duration-200 cursor-pointer",
          selected ? "ring-2 ring-primary border-primary shadow-primary/20 z-50" : "border-border/60 hover:shadow-md hover:border-primary/40",
          isRoot && "border-primary/80 border-2 bg-primary/5",
          isAI && "border-purple-500/40 bg-purple-500/5"
        )}
        onClick={() => selectNode(id)}
      >
        {selected && (
          <div 
            className="absolute left-0 right-0 flex justify-center gap-2.5 items-center pointer-events-auto z-50"
            style={{ 
              top: `-${Math.max(72, 72 * uiScale)}px`,
              transform: `scale(${uiScale})`,
              transformOrigin: 'bottom center'
            }}
          >
            <Button 
              variant="secondary" 
              className="h-10 rounded-full shadow-xl border border-border/50 bg-card/95 backdrop-blur text-foreground hover:bg-purple-500 hover:text-white hover:border-purple-600 transition-all gap-2 px-4 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                addChildNode(id, true);
              }}
              title="AI Brainstorm"
            >
              <Sparkles className="w-4 h-4 text-purple-500 group-hover:text-white" />
              <span className="text-sm font-semibold tracking-wide">Brainstorm</span>
            </Button>
            <Button 
              variant="secondary" 
              className="h-10 rounded-full shadow-xl border border-border/50 bg-card/95 backdrop-blur text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all gap-2 px-4 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                addChildNode(id, false);
              }}
              title="Add Manual Idea"
            >
              <Plus className="w-4 h-4 text-primary group-hover:text-primary-foreground" />
              <span className="text-sm font-semibold tracking-wide">Add Idea</span>
            </Button>
          </div>
        )}

        {!isRoot && selected && (
          <div className="absolute -top-3 -right-3 z-50 pointer-events-auto" style={{ transform: `scale(${uiScale})`, transformOrigin: 'center' }}>
            <Button
              variant="destructive"
              size="icon"
              className="w-6 h-6 rounded-full shadow-lg border border-background hover:scale-110 transition-transform cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                deleteNode(id);
              }}
              title="Delete Node"
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        )}

        <Handle 
          type="target" 
          id="left"
          position={Position.Left} 
          className={cn(
            "w-6 h-6 -ml-3 rounded-full border-[3px] border-background transition-colors cursor-crosshair z-20 flex items-center justify-center hover:brightness-110",
            selected ? "opacity-100 bg-primary" : "opacity-60 group-hover:opacity-100 bg-muted-foreground",
            isAI && selected && "bg-purple-500",
            "before:content-[''] before:absolute before:-inset-8 before:rounded-full before:bg-transparent"
          )} 
          style={{ transform: `scale(${uiScale})`, transformOrigin: 'center' }}
        />
        
        <div className={cn("p-1.5 border-b flex items-center justify-between rounded-t-2xl", teamStyles.replace(/text-\S+/, ''))}>
          <div className="p-1 cursor-grab active:cursor-grabbing text-muted-foreground/50 hover:text-foreground transition-colors drag-handle">
            <GripHorizontal className="w-4 h-4 pointer-events-none" />
          </div>
          <div className="flex gap-1.5 items-center flex-wrap justify-end">
            {role && (
               <div className="px-2 py-0.5 rounded-full bg-background/80 text-[9px] font-bold tracking-wider uppercase text-muted-foreground shadow-sm border border-border/50 truncate max-w-[100px]">
                 {role}
               </div>
            )}
            <div className={cn(
              "px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-sm border border-border/50",
              data.nodeType ? `bg-background/90 ${data.color || 'text-muted-foreground'}` : "bg-background/80 text-muted-foreground"
            )}>
              {isRoot ? 'Core Concept' : data.nodeType ? (data.nodeType as string) : isAI ? 'AI Generated' : 'Idea'}
            </div>
          </div>
        </div>

        <div className="p-4 flex flex-col gap-3">
          {(agentName || persona) && (
            <div className="flex flex-col gap-1.5 mb-2 bg-muted/30 p-2.5 rounded-lg border border-border/50">
               {agentName && (
                 <div className="text-sm font-bold flex items-center gap-2">
                   <User className="w-4 h-4 text-primary"/> 
                   <span className="truncate">{agentName}</span>
                 </div>
               )}
               <div className="flex flex-wrap gap-2 text-xs text-muted-foreground font-medium items-center">
                 {persona && (
                   <span className="flex items-center gap-1.5 bg-background px-2 py-1 rounded-md shadow-sm border border-border/50">
                     <Briefcase className="w-3 h-3 text-blue-500"/> {persona}
                   </span>
                 )}
                 {skillLevel && (
                   <span className="px-1.5 py-1 rounded-md bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-wider border border-primary/20">
                     {skillLevel}
                   </span>
                 )}
               </div>
            </div>
          )}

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
          
          {teamUnit && (
             <div className="mt-1 flex items-center justify-end">
               <span className={cn("text-[10px] font-bold tracking-widest uppercase", teamStyles.match(/text-\S+/)?.[0] || 'text-muted-foreground')}>
                 {teamUnit}
               </span>
             </div>
          )}
        </div>

        <Handle 
          type="source" 
          id="right"
          position={Position.Right} 
          className={cn(
            "w-6 h-6 -mr-3 rounded-full border-[3px] border-background transition-colors cursor-crosshair z-20 flex items-center justify-center hover:brightness-110",
            selected ? "opacity-100 bg-primary" : "opacity-60 group-hover:opacity-100 bg-muted-foreground",
            isAI && selected && "bg-purple-500",
            "after:content-[''] after:absolute after:-inset-8 after:rounded-full after:bg-transparent"
          )} 
          style={{ transform: `scale(${uiScale})`, transformOrigin: 'center' }}
        />
      </div>
    </>
  );
}