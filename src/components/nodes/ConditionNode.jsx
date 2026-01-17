import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { GitFork } from 'lucide-react';

const ConditionNode = ({ data, isConnectable }) => {
    return (
        <div className="relative group">
            {/* Diamond Shape Container */}
            <div className="w-24 h-24 bg-emerald-500 rotate-45 transform shadow-lg flex items-center justify-center border-4 border-emerald-600 transition-transform group-hover:scale-105">
                <div className="-rotate-45 p-1 text-center">
                    <GitFork className="w-6 h-6 text-white mx-auto mb-1" />
                    <span className="text-[10px] font-bold text-white block leading-tight">Check</span>
                </div>
            </div>

            {/* Input Handle */}
            <Handle
                type="target"
                position={Position.Left}
                isConnectable={isConnectable}
                className="!bg-emerald-700 !w-3 !h-3 -translate-x-[6px]"
                style={{ top: '50%' }}
            />

            {/* YES Output Handle */}
            <div className="absolute -top-4 right-[0px] text-xs font-bold text-emerald-600">Yes</div>
            <Handle
                id="yes"
                type="source"
                position={Position.Top}
                isConnectable={isConnectable}
                className="!bg-emerald-500 !w-3 !h-3"
                style={{ left: '50%' }}
            />

            {/* NO Output Handle */}
            <div className="absolute -bottom-6 right-[0px] text-xs font-bold text-red-500">No</div>
            <Handle
                id="no"
                type="source"
                position={Position.Bottom}
                isConnectable={isConnectable}
                className="!bg-red-500 !w-3 !h-3"
                style={{ left: '50%' }}
            />
        </div>
    );
};

export default memo(ConditionNode);
