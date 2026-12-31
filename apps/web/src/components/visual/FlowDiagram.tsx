import { useMemo } from 'react';
import {
  Background,
  Edge,
  Handle,
  MarkerType,
  Node,
  NodeProps,
  Position,
  ReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { FlowEdgeDef, FlowNodeDef } from '@devvisual/shared';

interface CustomNodeData extends Record<string, unknown> {
  label: string;
  subtitle?: string;
  kind: FlowNodeDef['kind'];
  isActive: boolean;
}

const KIND_STYLES: Record<
  FlowNodeDef['kind'],
  { border: string; badge: string; text: string }
> = {
  ui: { border: '#38BDF8', badge: 'UI', text: '#7DD3FC' },
  event: { border: '#F59E0B', badge: 'EVENT', text: '#FCD34D' },
  action: { border: '#A78BFA', badge: 'ACTION', text: '#C4B5FD' },
  middleware: { border: '#818CF8', badge: 'MW', text: '#A5B4FC' },
  reducer: { border: '#EC4899', badge: 'REDUCER', text: '#F9A8D4' },
  store: { border: '#10B981', badge: 'STORE', text: '#6EE7B7' },
  cache: { border: '#2DD4BF', badge: 'CACHE', text: '#5EEAD4' },
  network: { border: '#60A5FA', badge: 'HTTP', text: '#93C5FD' },
  server: { border: '#F97316', badge: 'API', text: '#FDBA74' },
  selector: { border: '#22D3EE', badge: 'SELECT', text: '#67E8F9' },
};

function ConceptNode({ data }: NodeProps<Node<CustomNodeData>>) {
  const palette = KIND_STYLES[data.kind] ?? KIND_STYLES.ui;
  const active = data.isActive;

  return (
    <div
      className="min-w-[155px] rounded-xl border px-3.5 py-2.5 transition-all duration-300"
      style={{
        background: active ? '#172038' : '#0E1526',
        borderColor: active ? palette.border : '#24304B',
        boxShadow: active
          ? `0 0 0 2px ${palette.border}55, 0 12px 30px -10px ${palette.border}77`
          : '0 4px 14px rgba(0,0,0,0.35)',
        transform: active ? 'scale(1.04)' : 'scale(1)',
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!bg-slate-600 !border-slate-900 !w-2 !h-2"
      />
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        className="!bg-slate-600 !border-slate-900 !w-2 !h-2"
      />
      <div className="flex items-center justify-between gap-2 mb-1">
        <span
          className="text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded"
          style={{
            color: palette.text,
            backgroundColor: `${palette.border}22`,
          }}
        >
          {palette.badge}
        </span>
        {active && (
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: palette.border }}
          />
        )}
      </div>
      <div className="text-xs font-semibold text-white leading-tight">
        {data.label}
      </div>
      {data.subtitle && (
        <div className="text-[10px] text-slate-400 mt-0.5 leading-snug">
          {data.subtitle}
        </div>
      )}
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-slate-600 !border-slate-900 !w-2 !h-2"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        className="!bg-slate-600 !border-slate-900 !w-2 !h-2"
      />
    </div>
  );
}

const nodeTypes = {
  concept: ConceptNode,
};

interface FlowDiagramProps {
  nodes: FlowNodeDef[];
  edges: FlowEdgeDef[];
  activeNodeId?: string;
  activeEdgeId?: string;
  height?: number;
}

export function FlowDiagram({
  nodes,
  edges,
  activeNodeId,
  activeEdgeId,
  height = 320,
}: FlowDiagramProps) {
  const rfNodes = useMemo<Node<CustomNodeData>[]>(
    () =>
      nodes.map((node) => ({
        id: node.id,
        type: 'concept',
        position: { x: node.x, y: node.y },
        data: {
          label: node.label,
          subtitle: node.subtitle,
          kind: node.kind,
          isActive: node.id === activeNodeId,
        },
        draggable: false,
      })),
    [nodes, activeNodeId]
  );

  const rfEdges = useMemo<Edge[]>(
    () =>
      edges.map((edge) => {
        const isActive = edge.id === activeEdgeId;
        return {
          id: edge.id,
          source: edge.source,
          target: edge.target,
          label: edge.label,
          animated: isActive,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: isActive ? '#A78BFA' : '#475569',
          },
          style: {
            stroke: isActive ? '#A78BFA' : '#334155',
            strokeWidth: isActive ? 2.5 : 1.5,
          },
          labelStyle: {
            fill: isActive ? '#E9D5FF' : '#94A3B8',
            fontSize: 10,
            fontWeight: 600,
          },
          labelBgStyle: {
            fill: '#0B101D',
            fillOpacity: 0.9,
          },
          labelBgPadding: [4, 2] as [number, number],
          labelBgBorderRadius: 4,
        };
      }),
    [edges, activeEdgeId]
  );

  return (
    <div
      className="w-full rounded-xl border border-slate-800 bg-surface-950 overflow-hidden"
      style={{ height }}
    >
      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.22 }}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnDrag={false}
        zoomOnScroll={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#1E2942" gap={20} size={1} />
      </ReactFlow>
    </div>
  );
}
