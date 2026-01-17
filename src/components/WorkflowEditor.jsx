import React, { useCallback, useRef } from 'react';
import ReactFlow, {
    addEdge,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    MarkerType,
    useReactFlow
} from 'reactflow';
import 'reactflow/dist/style.css';

import TextInputNode from './nodes/TextInputNode';
import PromptNode from './nodes/PromptNode';
import LLMNode from './nodes/LLMNode';
import ConditionNode from './nodes/ConditionNode';
import OutputNode from './nodes/OutputNode';

const nodeTypes = {
    textInput: TextInputNode,
    prompt: PromptNode,
    llm: LLMNode,
    condition: ConditionNode,
    output: OutputNode,
};

const initialNodes = [
    {
        id: '1',
        type: 'textInput',
        position: { x: 50, y: 200 },
        data: { label: 'Hello {{name}}, your order {{orderId}} is ready' }
    },
    {
        id: '2',
        type: 'prompt',
        position: { x: 400, y: 200 },
        data: { label: 'Format Prompt' }
    },
    {
        id: '3',
        type: 'llm',
        position: { x: 750, y: 200 },
        data: { label: 'GPT-4 Engine' }
    },
    {
        id: '4',
        type: 'condition',
        position: { x: 1100, y: 200 },
        data: { label: 'Check Sentiment' }
    },
    {
        id: '5',
        type: 'output',
        position: { x: 1350, y: 100 },
        data: { output: 'Positive: Great to hear!' }
    },
    {
        id: '6',
        type: 'output',
        position: { x: 1350, y: 350 },
        data: { output: 'Negative: Escalate case' }
    },
];

const initialEdges = [
    { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#94a3b8' } },
    { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#94a3b8' } },
    { id: 'e3-4', source: '3', target: '4', animated: true, style: { stroke: '#94a3b8' } },
    { id: 'e4-5', source: '4', sourceHandle: 'yes', target: '5', label: 'Yes', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#10b981' } },
    { id: 'e4-6', source: '4', sourceHandle: 'no', target: '6', label: 'No', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#ef4444' } },
];

const WorkflowEditor = () => {
    const reactFlowWrapper = useRef(null);
    const {
        project,
        setNodes,
        addNodes,
        setEdges,
        addEdges
    } = useReactFlow();

    // We use Refs for initial load if we want, or just empty. 
    // Actually, to use hooks like setNodes effectively from Navbar, 
    // it's best to let ReactFlow manage state or we manage it in a Context that both share.
    // Given the constraints and existing code, making it Uncontrolled with 'defaultNodes' is the quickest fix.

    // However, we need to handle onConnect.
    const onConnect = useCallback((params) => addEdges(addEdge({ ...params, animated: true }, [])), [addEdges]);

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow');
            if (typeof type === 'undefined' || !type) {
                return;
            }

            const position = reactFlowWrapper.current.getBoundingClientRect();
            const clientX = event.clientX;
            const clientY = event.clientY;

            const projectedPosition = project({
                x: clientX - position.left,
                y: clientY - position.top,
            });

            const newNode = {
                id: `${type}_${Date.now()}`,
                type,
                position: projectedPosition,
                data: { label: `${type} node` },
            };

            addNodes(newNode);
        },
        [addNodes, project]
    );

    return (
        <div className="flex-1 h-full bg-slate-50" ref={reactFlowWrapper}>
            <ReactFlow
                defaultNodes={initialNodes}
                defaultEdges={initialEdges}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                onDragOver={onDragOver}
                onDrop={onDrop}
                fitView
                className="bg-grid-pattern"
            >
                <Background gap={20} color="#f1f5f9" />
                <Controls className="!bg-white !shadow-sm !border !border-slate-200" />
                <MiniMap className="!bg-slate-50 border border-slate-200 rounded overflow-hidden" maskColor="#e2e8f0" nodeColor="#94a3b8" />
            </ReactFlow>
        </div>
    );
};

export default WorkflowEditor;
