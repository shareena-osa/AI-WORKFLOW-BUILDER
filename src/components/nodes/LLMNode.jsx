import React, { memo, useState } from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';
import { Bot, Loader2, Sparkles } from 'lucide-react';

const LLMNode = ({ id, data, isConnectable }) => {
    const { setNodes } = useReactFlow();
    const [loading, setLoading] = useState(false);
    const [generated, setGenerated] = useState(false);

    const handleGenerate = () => {
        setLoading(true);
        // Simulate AI generation delay
        setTimeout(() => {
            setLoading(false);
            setGenerated(true);

            // Update the node data with the "response"
            setNodes((nds) =>
                nds.map((node) => {
                    if (node.id === id) {
                        return {
                            ...node,
                            data: {
                                ...node.data,
                                output: "AI Analysis: The customer sentiment appears positive based on the input text."
                            }
                        };
                    }
                    return node;
                })
            );
        }, 2000);
    };

    return (
        <div className="w-64 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-purple-600 p-3 flex items-center gap-2">
                <Bot className="w-4 h-4 text-white" />
                <span className="font-semibold text-white text-sm">LLM Engine</span>
            </div>

            <div className="p-4 bg-slate-50">
                <div className="flex justify-between items-center mb-2">
                    <div className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded font-medium">Model: GPT-4</div>
                    {generated && <Sparkles className="w-3 h-3 text-yellow-500 animate-pulse" />}
                </div>

                <p className="text-xs text-slate-600 mb-3">
                    {generated
                        ? <span className="text-slate-800 font-medium italic">"Response Generated"</span>
                        : "Simulates AI processing. Connect prompt to input."
                    }
                </p>

                <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className={`w-full text-xs py-1.5 rounded transition-all flex items-center justify-center gap-2 ${loading
                            ? 'bg-purple-400 text-white cursor-wait'
                            : 'bg-purple-600 hover:bg-purple-700 text-white'
                        }`}
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-3 h-3 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        'Generate Response'
                    )}
                </button>
            </div>

            <Handle
                type="target"
                position={Position.Left}
                isConnectable={isConnectable}
                className="!bg-purple-600 !w-3 !h-3"
            />
            <Handle
                type="source"
                position={Position.Right}
                isConnectable={isConnectable}
                className="!bg-purple-600 !w-3 !h-3"
            />
        </div>
    );
};

export default memo(LLMNode);
