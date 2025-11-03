import { Position, Handle, useNodeId, useReactFlow } from '@xyflow/react';
import { FaWhatsapp } from 'react-icons/fa';

const SendMessageNode = (props) => {
  const { data } = props;
  const id = useNodeId();
  const reactFlowInstance = useReactFlow();

  // To get connections for a specific handle on a node
  const connections = reactFlowInstance.getNodeConnections({
    nodeId: id as any,
    type: 'source',
  });

  const isSourceConnectable = connections.length < 1;

  return (
    <div className="sendMessageNode">
      <div className="sendMessageTitle">
        <div>
          <p>Send Message</p>
        </div>
        <div>
          <FaWhatsapp />
        </div>
      </div>
      <div className="sendMessageBody">
        <p>{data.label}</p>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isSourceConnectable}
      />
      <Handle type="target" position={Position.Left} />
    </div>
  );
};

export default SendMessageNode;
