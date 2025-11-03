import type { Node } from '@xyflow/react';
import { FaArrowLeft, FaRegComment } from 'react-icons/fa';

import { useEffect, useState } from 'react';

type Props = {
  updateNodeType: (type: 'text' | 'sendMessage' | 'image') => void;
  selectedNode: Node | undefined;
  updateNodeDetails: (node: Node) => void;
  removeSelectedNode: () => void;
};

const EntityPanel = (props: Props) => {
  const {
    selectedNode,
    updateNodeType,
    removeSelectedNode,
    updateNodeDetails,
  } = props;
  const [value, setValue] = useState<string>();
  useEffect(() => {
    if (selectedNode) {
      setValue(selectedNode.data.label as any);
    }
  }, [selectedNode]);

  if (selectedNode) {
    return (
      <div className="entityPanelEditMode">
        <div className="nodeData">
          <div className="backButtonContainer">
            <button className="backButton" onClick={removeSelectedNode}>
              <FaArrowLeft />
            </button>
          </div>
          <div className="nodeType">
            <p className="nodeName">{selectedNode.type}</p>
          </div>
        </div>
        <div className="nodeInputContainer">
          <textarea
            className="nodeInput"
            value={value}
            onChange={(e) => {
              const value = e.target.value;
              const newNode = {
                ...selectedNode,
                data: {
                  label: value,
                },
              };
              setValue(value);
              updateNodeDetails(newNode);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="entityPanel">
      <div
        className="node"
        draggable
        onDragStart={() => updateNodeType('sendMessage')}
      >
        <div className="nodeIcon">
          <FaRegComment />
        </div>
        <div>
          <p>Message</p>
        </div>
      </div>
    </div>
  );
};

export default EntityPanel;
