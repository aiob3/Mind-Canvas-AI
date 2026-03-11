import { useEffect, useState } from 'react';
import { useStore } from '@/store';
import ReactMarkdown from 'react-markdown';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Download, FolderOpen, PanelRightClose, PenLine, Eye, User, Briefcase, Cpu, Palette, Network } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const SKILL_LEVELS = ["Novice", "Intermediate", "Senior", "Expert", "Master"];
const PERSONAS = ["Developer", "Designer", "Product Manager", "Data Scientist", "DevOps", "Architect", "Strategist", "Researcher"];
const TEAM_UNITS = ["Core Platform", "Growth", "Data & AI", "Internal Tools", "Client Success", "Innovation Labs"];
const ROLES = ["Stakeholder", "Orchestrator", "Decision Maker", "Individual Contributor", "Observer"];

export function MarkdownEditor() {
  const { markdownContent, setMarkdownContent, isSidebarOpen, toggleSidebar, selectedNodeId, nodes, updateNodeData } = useStore();
  const [isPreview, setIsPreview] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'properties'>('content');
  const { toast } = useToast();

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  if (!isSidebarOpen) return null;

  const handleUpdateProperty = (key: string, value: string) => {
    if (selectedNodeId) {
      updateNodeData(selectedNodeId, { [key]: value });
    }
  };

  return (
    <div className="w-full md:w-[450px] lg:w-[500px] h-full flex flex-col border-l bg-background/95 backdrop-blur-xl shadow-2xl transition-all duration-300 animate-in slide-in-from-right-8 z-20 relative">
      <div className="flex items-center justify-between p-4 border-b bg-muted/10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleSidebar} className="rounded-full hover:bg-muted" title="Close Panel">
            <PanelRightClose className="w-4 h-4" />
          </Button>
          <div className="flex flex-col">
            <h2 className="text-sm font-bold tracking-tight text-foreground">
              {selectedNode ? selectedNode.data.label as string : 'Workspace'}
            </h2>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
              {selectedNode ? (selectedNode.data.nodeType as string || 'Node Context') : 'Global Context'}
            </span>
          </div>
        </div>
        
        {selectedNode && (
          <div className="flex items-center bg-muted/50 rounded-full p-1 border">
            <Button 
              variant={activeTab === 'content' ? "secondary" : "ghost"} 
              size="sm" 
              onClick={() => setActiveTab('content')} 
              className="h-7 text-xs rounded-full px-3"
            >
               Content
            </Button>
            <Button 
              variant={activeTab === 'properties' ? "secondary" : "ghost"} 
              size="sm" 
              onClick={() => setActiveTab('properties')} 
              className="h-7 text-xs rounded-full px-3"
            >
               Properties
            </Button>
          </div>
        )}
      </div>
      
      {activeTab === 'content' ? (
        <>
          <div className="flex items-center justify-between px-4 py-3 border-b bg-card/50">
             <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                <Button variant="outline" size="sm" className="h-8 text-xs rounded-lg shadow-sm bg-background hover:bg-muted transition-colors" onClick={() => {
                    toast({ title: "Obsidian Vault Synced", description: "Successfully pushed changes to local Obsidian vault.", variant: "default" });
                }}>
                  <Download className="w-3.5 h-3.5 mr-2 text-purple-500" /> Sync
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-xs rounded-lg shadow-sm bg-background hover:bg-muted transition-colors" onClick={() => {
                    toast({ title: "Repository Loaded", description: "Successfully loaded .md files from target folder." });
                }}>
                  <FolderOpen className="w-3.5 h-3.5 mr-2 text-blue-500" /> Load
                </Button>
             </div>
             
             <div className="flex items-center bg-muted/30 rounded-md p-0.5 border">
              <Button 
                variant={!isPreview ? "secondary" : "ghost"} 
                size="sm" 
                onClick={() => setIsPreview(false)} 
                className="h-6 text-[10px] rounded-md px-2"
              >
                <PenLine className="w-3 h-3 mr-1" /> Edit
              </Button>
              <Button 
                variant={isPreview ? "secondary" : "ghost"} 
                size="sm" 
                onClick={() => setIsPreview(true)} 
                className="h-6 text-[10px] rounded-md px-2"
              >
                <Eye className="w-3 h-3 mr-1" /> View
              </Button>
            </div>
          </div>

          <ScrollArea className="flex-1">
            {isPreview ? (
              <div className="p-8 prose prose-sm dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-primary prose-pre:bg-muted prose-pre:border prose-pre:border-border">
                <ReactMarkdown>{markdownContent}</ReactMarkdown>
              </div>
            ) : (
              <textarea
                className="w-full min-h-[calc(100vh-140px)] p-8 bg-transparent border-none resize-none outline-none font-mono text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/50 focus:ring-0"
                value={markdownContent}
                onChange={(e) => setMarkdownContent(e.target.value)}
                placeholder="Document your thoughts, links, and strategies here...\n\nSupports full Markdown syntax."
                spellCheck="false"
              />
            )}
          </ScrollArea>
        </>
      ) : (
        <ScrollArea className="flex-1 bg-muted/5">
          <div className="p-6 space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b pb-2">
                <User className="w-4 h-4 text-primary" /> Identity & Role
              </h3>
              
              <div className="space-y-3">
                <div className="grid gap-1.5">
                  <Label className="text-xs font-medium text-muted-foreground">Agent Name</Label>
                  <Input 
                    value={(selectedNode?.data?.agentName as string) || ''} 
                    onChange={(e) => handleUpdateProperty('agentName', e.target.value)}
                    placeholder="e.g. Architect-1, DataScout"
                    className="h-9 bg-background"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">Persona</Label>
                    <Select value={(selectedNode?.data?.persona as string) || ''} onValueChange={(v) => handleUpdateProperty('persona', v)}>
                      <SelectTrigger className="h-9 bg-background"><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent>
                        {PERSONAS.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">Skill Level</Label>
                    <Select value={(selectedNode?.data?.skillLevel as string) || ''} onValueChange={(v) => handleUpdateProperty('skillLevel', v)}>
                      <SelectTrigger className="h-9 bg-background"><SelectValue placeholder="Select..." /></SelectTrigger>
                      <SelectContent>
                        {SKILL_LEVELS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b pb-2">
                <Briefcase className="w-4 h-4 text-primary" /> Organization
              </h3>
              
              <div className="space-y-3">
                <div className="grid gap-1.5">
                  <Label className="text-xs font-medium text-muted-foreground">Business Unit / Team</Label>
                  <Select value={(selectedNode?.data?.teamUnit as string) || ''} onValueChange={(v) => handleUpdateProperty('teamUnit', v)}>
                    <SelectTrigger className="h-9 bg-background"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {TEAM_UNITS.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-1.5">
                  <Label className="text-xs font-medium text-muted-foreground">Role / Authority</Label>
                  <Select value={(selectedNode?.data?.role as string) || ''} onValueChange={(v) => handleUpdateProperty('role', v)}>
                    <SelectTrigger className="h-9 bg-background"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      {ROLES.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-sm font-semibold flex items-center gap-2 border-b pb-2">
                <Cpu className="w-4 h-4 text-primary" /> Execution Context
              </h3>
              
              <div className="grid gap-1.5">
                  <Label className="text-xs font-medium text-muted-foreground">Capabilities (CLI, API, DB)</Label>
                  <Input 
                    value={(selectedNode?.data?.capabilities as string) || ''} 
                    onChange={(e) => handleUpdateProperty('capabilities', e.target.value)}
                    placeholder="e.g. bash, postgres, github-api"
                    className="h-9 bg-background"
                  />
              </div>
            </div>
          </div>
        </ScrollArea>
      )}
    </div>
  );
}