import { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  NodeTypes,
} from '@xyflow/react';
import { MindMapNode } from './MindMapNode';
import { useStore } from '@/store';
import { useTheme } from 'next-themes';

const nodeTypes: NodeTypes = {
  mindmap: MindMapNode,
};

export function CanvasEditor() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, selectNode } = useStore();
  const { theme } = useTheme();

  return (
    <div className="w-full h-full bg-background" onClick={(e) => {
        // Only deselect if clicking directly on the wrapper, not a node
        if (e.target === e.currentTarget) {
          selectNode(null);
        }
    }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        className="touch-none"
        colorMode={theme === 'dark' ? 'dark' : 'light'}
        onPaneClick={() => selectNode(null)}
      >
        <Controls />
        <MiniMap zoomable pannable className="bg-card" />
        <Background gap={12} size={1} color="hsl(var(--muted-foreground))" />
      </ReactFlow>
    </div>
  );
}