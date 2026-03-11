import { CanvasEditor } from '@/components/canvas/CanvasEditor';
import { MarkdownEditor } from '@/components/MarkdownEditor';
import { NodeGallery } from '@/components/canvas/NodeGallery';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store';
import { PanelLeftClose, PanelRightOpen, Share2, Network, Sparkles, LayoutTemplate } from 'lucide-react';
import { ThemeProvider, useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="rounded-full w-9 h-9"
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}

export default function Home() {
  const { isSidebarOpen, toggleSidebar, isNodeGalleryOpen, toggleNodeGallery } = useStore();

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="flex h-screen w-screen overflow-hidden bg-background font-sans selection:bg-primary/20">
        
        {/* Left Sidebar - Mindset Templates */}
        <NodeGallery />

        {/* Main Canvas Area */}
        <main className="flex-1 relative h-full flex flex-col z-0">
          {/* Header/Toolbar overlay */}
          <header className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-3 pointer-events-auto bg-card/80 backdrop-blur-xl p-2 pr-4 rounded-2xl border shadow-lg">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 rounded-xl hidden sm:flex" 
                onClick={toggleNodeGallery}
                title="Toggle Templates"
              >
                <LayoutTemplate className="w-4 h-4" />
              </Button>
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center text-primary-foreground shadow-inner">
                <Network className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-sm tracking-tight hidden sm:block leading-tight">Agentic Canvas</h1>
                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest hidden sm:block leading-tight">Visual Workflow</p>
              </div>
            </div>

            <div className="flex items-center gap-1 pointer-events-auto bg-card/80 backdrop-blur-xl p-1.5 rounded-2xl border shadow-lg">
              <ThemeToggle />
              <div className="w-px h-6 bg-border mx-1" />
              <Button variant="ghost" size="sm" className="hidden sm:flex gap-2 rounded-xl h-9 px-4 font-medium hover:bg-muted">
                <Share2 className="w-4 h-4" /> Share
              </Button>
              <Button 
                variant={isSidebarOpen ? "secondary" : "default"}
                size="sm" 
                onClick={toggleSidebar}
                className="rounded-xl h-9 px-4 gap-2 font-medium shadow-sm"
              >
                {isSidebarOpen ? (
                  <>
                    <PanelLeftClose className="w-4 h-4" />
                    <span className="hidden sm:inline">Close Panel</span>
                  </>
                ) : (
                  <>
                    <PanelRightOpen className="w-4 h-4" />
                    <span className="hidden sm:inline">Open Notes</span>
                  </>
                )}
              </Button>
            </div>
          </header>

          {/* AI Floating Helper (Mock) */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-auto">
             <Button variant="outline" className="rounded-full shadow-2xl bg-card/90 backdrop-blur-xl border-purple-500/30 hover:bg-purple-500/10 hover:border-purple-500/50 transition-all px-6 py-6 group">
                <Sparkles className="w-5 h-5 mr-2 text-purple-500 group-hover:animate-pulse" />
                <span className="font-medium text-sm">Need ideas? Select a node to brainstorm</span>
             </Button>
          </div>

          <CanvasEditor />
        </main>

        {/* Split Screen Markdown Editor */}
        <MarkdownEditor />
      </div>
    </ThemeProvider>
  );
}