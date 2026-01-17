import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { FileEdit } from 'lucide-react';

const PromptNode = ({ data, isConnectable }) => {
    return (
        <div className="w-64 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-orange-500 p-3 flex items-center gap-2">
                <FileEdit className="w-4 h-4 text-white" />
                <span className="font-semibold text-white text-sm">Prompt Formatter</span>
            </div>

            <div className="p-4">
                <div className="text-xs text-slate-500 mb-2">Tweaks message, prepares for AI</div>
                <div className="bg-orange-50 text-orange-800 p-2 rounded text-xs border border-orange-100">
                    Format Prompt
                </div>
            </div>

            <Handle
                type="target"
                position={Position.Left}
                isConnectable={isConnectable}
                className="!bg-orange-500 !w-3 !h-3"
            />
            <Handle
                type="source"
                position={Position.Right}
                isConnectable={isConnectable}
                className="!bg-orange-500 !w-3 !h-3"
            />
        </div>
    );
};

export default memo(PromptNode);
