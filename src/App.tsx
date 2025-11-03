import './App.css';

import FlowChart from './components/FlowChart/index.tsx';
import Navbar from './components/Navbar/index.tsx';
import EntityPanel from './components/EntityPanel/index.tsx';
import Error from './components/Error/index.tsx';
import {
  type Node,
  type Edge,
  type NodeChange,
  applyNodeChanges,
  type EdgeChange,
  applyEdgeChanges,
  addEdge,
  useReactFlow,
} from '@xyflow/react';
import { useCallback, useState, useEffect } from 'react';

const initialNodes: Array<Node> = [];
const initialEdges: Array<Edge> = [];

let count = 0;

function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const { screenToFlowPosition } = useReactFlow();
  const [canSave, setCanSave] = useState(false);
  const [nodeType, setNodeType] = useState<'text' | 'sendMessage' | 'image'>();
  const [selectedNode, setSelectedNode] = useState<Node | undefined>();
  const [showError, setShowError] = useState(false);
  useEffect(() => {
    if (nodes.length) {
      setCanSave(true);
    }
  }, [nodes]);

  const onDragOverHandler = (e) => {
    e.preventDefault();
  };

  const onDropHandler = (e) => {
    e.preventDefault();
    count++;

    // Get client coordinates of the drop
    const clientX = e.clientX;
    const clientY = e.clientY;

    // Project client coordinates to flow coordinates
    const flowCoordinates = screenToFlowPosition({ x: clientX, y: clientY });

    const node: Node = {
      id: `n-${count}`,
      position: {
        x: flowCoordinates.x,
        y: flowCoordinates.y,
      },
      data: {
        label: `test message ${count}`,
      },
      type: nodeType,
    };

    setNodes([...nodes, node]);
  };

  const onNodesChange = useCallback((changes: NodeChange<Node>[]) => {
    setShowError(false);
    setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot));
  }, []);

  const onEdgesChange = useCallback(
    (changes: EdgeChange<{ id: string; source: string; target: string }>[]) => {
      setShowError(false);
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot));
    },
    []
  );
  const onConnect = useCallback((params) => {
    setShowError(false);
    const newEdge = {
      ...params,
      markerEnd: {
        type: 'arrowclosed', // or markerType.arrowclosed
        width: 20,
        height: 20,
      },
    };
    setEdges((eds) => addEdge(newEdge, eds));
  }, []);

  const updateNodeType = (type: 'text' | 'sendMessage' | 'image') => {
    setNodeType(type);
  };

  const onNodeClick = (event: MouseEvent, node: Node) => {
    // save the selected node
    setSelectedNode(node);
  };

  const onUpdateNodeDetails = (node: Node) => {
    const otherNodes = nodes.filter((n) => n.id !== node.id);
    setNodes([...otherNodes, node]);
  };

  const onSave = () => {
    const connectedNodesIds = edges.map((ed) => ed.target);
    const orphanNodes = nodes.filter(
      (node) => !connectedNodesIds.includes(node.id)
    );

    if (orphanNodes.length > 1) {
      setShowError(true);
    }
  };

  return (
    <>
      <Navbar onClick={onSave} enabled={canSave} />
      {showError ? <Error /> : null}
      <div className="app">
        <FlowChart
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDragOverHandler={onDragOverHandler}
          onDropHandler={onDropHandler}
          onNodeClick={onNodeClick}
        />
        <EntityPanel
          selectedNode={selectedNode}
          updateNodeType={updateNodeType}
          removeSelectedNode={() => {
            setSelectedNode(undefined);
          }}
          updateNodeDetails={onUpdateNodeDetails}
        />
      </div>
    </>
  );
}

export default App;
