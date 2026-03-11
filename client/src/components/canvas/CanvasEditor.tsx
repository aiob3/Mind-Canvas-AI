import { useCallback, useMemo, useEffect, useRef } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  NodeTypes,
  EdgeTypes,
  ConnectionMode,
  useReactFlow,
  ReactFlowProvider
} from '@xyflow/react';
import { MindMapNode } from './MindMapNode';
import { CustomEdge } from './CustomEdge';
import { useStore } from '@/store';
import { useTheme } from 'next-themes';

const nodeTypes: NodeTypes = {
  mindmap: MindMapNode,
};

const edgeTypes: EdgeTypes = {
  custom: CustomEdge,
};

const defaultEdgeOptions = {
  type: 'custom',
  style: { strokeWidth: 2, opacity: 0.8 },
};

function CanvasEditorInner() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, selectNode } = useStore();
  const { theme } = useTheme();
  const { fitView } = useReactFlow();

  // Watch for new nodes and fit view when nodes are added
  const prevNodesLength = useRef(nodes.length);
  useEffect(() => {
    if (nodes.length > prevNodesLength.current) {
      setTimeout(() => {
        fitView({ duration: 800, padding: 0.2, maxZoom: 0.8 });
      }, 50);
    }
    prevNodesLength.current = nodes.length;
  }, [nodes.length, fitView]);

  return (
    <div className="w-full h-full bg-background/50">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.2, maxZoom: 0.8 }}
        minZoom={0.1}
        className="touch-none"
        colorMode={theme === 'dark' ? 'dark' : 'light'}
        onPaneClick={() => selectNode(null)}
        onSelectionChange={({ nodes }) => {
          if (nodes.length === 1) {
            selectNode(nodes[0].id);
          } else if (nodes.length === 0) {
            selectNode(null);
          }
        }}
        connectionMode={ConnectionMode.Loose}
        defaultEdgeOptions={defaultEdgeOptions}
      >
        <Controls className="bg-card border-border rounded-xl shadow-lg overflow-hidden" showInteractive={false} />
        <MiniMap 
          zoomable 
          pannable 
          className="bg-card/90 backdrop-blur border border-border shadow-xl rounded-2xl overflow-hidden" 
          maskColor={theme === 'dark' ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.5)'}
        />
        <Background gap={24} size={2} color={theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} />
      </ReactFlow>
    </div>
  );
}

export function CanvasEditor() {
  return (
    <ReactFlowProvider>
      <CanvasEditorInner />
    </ReactFlowProvider>
  );
}