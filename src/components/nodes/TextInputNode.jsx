import React, { memo } from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';
import { MessageSquareText } from 'lucide-react';

const TextInputNode = ({ id, data, isConnectable }) => {
    const { setNodes } = useReactFlow();

    const handleChange = (evt) => {
        const newVal = evt.target.value;
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === id) {
                    node.data = { ...node.data, label: newVal };
                }
                return node;
            })
        );
    };

    return (
        <div className="w-64 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-blue-500 p-3 flex items-center gap-2">
                <MessageSquareText className="w-4 h-4 text-white" />
                <span className="font-semibold text-white text-sm">Text Input</span>
            </div>

            <div className="p-4">
                <label className="block text-xs text-slate-500 mb-1">Message Template</label>
                <textarea
                    className="w-full text-xs p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    rows={3}
                    placeholder="Enter text here..."
                    defaultValue={data.label}
                    onChange={handleChange}
                />
            </div>

            <Handle
                type="source"
                position={Position.Right}
                isConnectable={isConnectable}
                className="!bg-blue-500 !w-3 !h-3"
            />
        </div>
    );
};

export default memo(TextInputNode);
