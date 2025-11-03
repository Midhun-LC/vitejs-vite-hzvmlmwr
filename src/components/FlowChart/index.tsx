import {
  ReactFlow,
  type NodeChange,
  type EdgeChange,
  type Edge,
  type Node,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import SendMessageNode from '../SendMessageNode/index.tsx';

const nodeTypes = {
  sendMessage: SendMessageNode as any,
};

type Props = {
  nodes: Array<Node>;
  edges: Array<Edge>;
  onNodesChange: (changes: NodeChange<Node>[]) => void;
  onEdgesChange: (
    changes: EdgeChange<{ id: string; source: string; target: string }>[]
  ) => void;
  onConnect: (params: any) => void;
  onDragOverHandler: (e: any) => void;
  onDropHandler: (e: any) => void;
  onNodeClick: (event: MouseEvent, node: Node) => void;
};

export default function FlowChart(props: Props) {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDragOverHandler,
    onDropHandler,
    onNodeClick,
  } = props;
  return (
    <div
      className="flowchart"
      onDragOver={onDragOverHandler}
      onDrop={onDropHandler}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        fitView
      />
    </div>
  );
}
