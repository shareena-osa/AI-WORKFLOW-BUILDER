import React, { memo, useEffect, useState } from 'react';
import { Handle, Position } from 'reactflow';
import { Terminal } from 'lucide-react';

const OutputNode = ({ data, isConnectable }) => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        // If output changes effectively, animate
        setAnimate(true);
        const timer = setTimeout(() => setAnimate(false), 500);
        return () => clearTimeout(timer);
    }, [data.output]);

    return (
        <div className={`w-64 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden transition-all duration-300 ${animate ? 'ring-2 ring-emerald-400 scale-105' : ''}`}>
            <div className="bg-slate-600 p-3 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-white" />
                <span className="font-semibold text-white text-sm">Output</span>
            </div>

            <div className="p-4 min-h-[80px] flex items-center justify-center bg-slate-50">
                <span className={`text-xs ${data.output ? 'text-slate-700 font-medium' : 'text-slate-400 italic'}`}>
                    {data.output || 'Waiting for result...'}
                </span>
            </div>

            <Handle
                type="target"
                position={Position.Left}
                isConnectable={isConnectable}
                className="!bg-slate-600 !w-3 !h-3"
            />
        </div>
    );
};

export default memo(OutputNode);
