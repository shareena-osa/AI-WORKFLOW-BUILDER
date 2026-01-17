import React from 'react';
import { MessageSquareText, FileEdit, Bot, GitFork, Terminal, Send } from 'lucide-react';

const Sidebar = () => {
    const onDragStart = (event, nodeType) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    };

    const handleSubmit = () => {
        alert("Workflow saved successfully! (Demo)");
    }

    return (
        <aside className="w-64 bg-slate-50 border-r border-slate-200 h-full flex flex-col shadow-sm z-10">
            <div className="p-4 border-b border-slate-200">
                <h2 className="font-bold text-slate-700">Nodes</h2>
                <p className="text-xs text-slate-500 mt-1">Drag and drop to build flow</p>
            </div>

            <div className="p-4 space-y-3 overflow-y-auto flex-1">
                <div
                    className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg cursor-grab hover:shadow-md hover:border-blue-400 transition-all select-none"
                    onDragStart={(event) => onDragStart(event, 'textInput')}
                    draggable
                >
                    <div className="bg-blue-100 p-2 rounded text-blue-600">
                        <MessageSquareText size={18} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">Text Input</span>
                </div>

                <div
                    className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg cursor-grab hover:shadow-md hover:border-orange-400 transition-all select-none"
                    onDragStart={(event) => onDragStart(event, 'prompt')}
                    draggable
                >
                    <div className="bg-orange-100 p-2 rounded text-orange-600">
                        <FileEdit size={18} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">Prompt Formatter</span>
                </div>

                <div
                    className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg cursor-grab hover:shadow-md hover:border-purple-400 transition-all select-none"
                    onDragStart={(event) => onDragStart(event, 'llm')}
                    draggable
                >
                    <div className="bg-purple-100 p-2 rounded text-purple-600">
                        <Bot size={18} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">LLM Engine</span>
                </div>

                <div
                    className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg cursor-grab hover:shadow-md hover:border-emerald-400 transition-all select-none"
                    onDragStart={(event) => onDragStart(event, 'condition')}
                    draggable
                >
                    <div className="bg-emerald-100 p-2 rounded text-emerald-600">
                        <GitFork size={18} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">Condition</span>
                </div>

                <div
                    className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg cursor-grab hover:shadow-md hover:border-slate-400 transition-all select-none"
                    onDragStart={(event) => onDragStart(event, 'output')}
                    draggable
                >
                    <div className="bg-slate-100 p-2 rounded text-slate-600">
                        <Terminal size={18} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">Output</span>
                </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50">
                <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium shadow-sm transition-colors text-sm flex items-center justify-center gap-2"
                >
                    <span>Submit Workflow</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
