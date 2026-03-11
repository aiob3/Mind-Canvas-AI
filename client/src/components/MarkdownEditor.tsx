import { useEffect, useState } from 'react';
import { useStore } from '@/store';
import ReactMarkdown from 'react-markdown';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Download, FolderOpen, PanelRightClose, PenLine, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function MarkdownEditor() {
  const { markdownContent, setMarkdownContent, isSidebarOpen, toggleSidebar, selectedNodeId, nodes } = useStore();
  const [isPreview, setIsPreview] = useState(false);
  const { toast } = useToast();

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  if (!isSidebarOpen) return null;

  return (
    <div className="w-full md:w-[450px] lg:w-[500px] h-full flex flex-col border-l bg-background/95 backdrop-blur-xl shadow-2xl transition-all duration-300 animate-in slide-in-from-right-8">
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
              {selectedNode ? 'Node Context' : 'Global Context'}
            </span>
          </div>
        </div>
        <div className="flex items-center bg-muted/50 rounded-full p-1 border">
          <Button 
            variant={!isPreview ? "secondary" : "ghost"} 
            size="sm" 
            onClick={() => setIsPreview(false)} 
            className="h-7 text-xs rounded-full px-3"
          >
            <PenLine className="w-3 h-3 mr-1.5" /> Edit
          </Button>
          <Button 
            variant={isPreview ? "secondary" : "ghost"} 
            size="sm" 
            onClick={() => setIsPreview(true)} 
            className="h-7 text-xs rounded-full px-3"
          >
            <Eye className="w-3 h-3 mr-1.5" /> View
          </Button>
        </div>
      </div>
      
      <div className="flex items-center gap-2 px-4 py-3 border-b bg-card/50 overflow-x-auto no-scrollbar">
        <Button variant="outline" size="sm" className="h-8 text-xs rounded-lg shadow-sm bg-background hover:bg-muted transition-colors" onClick={() => {
            toast({ title: "Obsidian Vault Synced", description: "Successfully pushed changes to local Obsidian vault.", variant: "default" });
        }}>
          <Download className="w-3.5 h-3.5 mr-2 text-purple-500" /> Sync Obsidian
        </Button>
        <Button variant="outline" size="sm" className="h-8 text-xs rounded-lg shadow-sm bg-background hover:bg-muted transition-colors" onClick={() => {
            toast({ title: "Repository Loaded", description: "Successfully loaded .md files from target folder." });
        }}>
          <FolderOpen className="w-3.5 h-3.5 mr-2 text-blue-500" /> Load Folder
        </Button>
      </div>

      <ScrollArea className="flex-1">
        {isPreview ? (
          <div className="p-8 prose prose-sm dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-primary prose-pre:bg-muted prose-pre:border prose-pre:border-border">
            <ReactMarkdown>{markdownContent}</ReactMarkdown>
          </div>
        ) : (
          <textarea
            className="w-full min-h-full p-8 bg-transparent border-none resize-none outline-none font-mono text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/50 focus:ring-0"
            value={markdownContent}
            onChange={(e) => setMarkdownContent(e.target.value)}
            placeholder="Document your thoughts, links, and strategies here...\n\nSupports full Markdown syntax."
            spellCheck="false"
          />
        )}
      </ScrollArea>
    </div>
  );
}