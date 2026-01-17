import React, { useState } from 'react';
import { Play, Sparkles, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useReactFlow } from 'reactflow';

const Navbar = (props) => {
    const { getNodes, getEdges, setNodes } = useReactFlow();
    const [isRunning, setIsRunning] = useState(false);
    const [status, setStatus] = useState(null); // 'success' | 'error'

    const handleRunAnalysis = async () => {
        setIsRunning(true);
        setStatus(null);
        if (props.onLog) props.onLog("Starting workflow simulation...", "info");

        const nodes = getNodes();
        const edges = getEdges();

        if (nodes.length === 0) {
            alert("No nodes to run!");
            setIsRunning(false);
            return;
        }

        // 1. Reset all nodes visual state
        setNodes(nds => nds.map(node => ({
            ...node,
            style: { ...node.style, border: '1px solid #e2e8f0', boxShadow: 'none' },
        })));

        await new Promise(r => setTimeout(r, 500));

        // 2. Find Start Node (TextInput)
        const startNode = nodes.find(n => n.type === 'textInput');
        if (!startNode) {
            alert("No Input Node found! Please add a Text Input node to start.");
            setIsRunning(false);
            return;
        }

        if (props.onLog) props.onLog(`Found start node: ${startNode.type}`, "info");

        // BFS / Traversal Queue
        // Queue stores: { node: NodeObject, inputData: any }
        let queue = [{ node: startNode, inputData: startNode.data.label }];

        const processQueue = async () => {
            if (queue.length === 0) {
                setIsRunning(false);
                setStatus('success');
                if (props.onLog) props.onLog("Workflow execution completed successfully.", "success");
                return;
            }

            const currentItem = queue.shift();
            const { node, inputData } = currentItem;

            if (props.onLog) props.onLog(`Processing NODE [${node.type}]...`, "info");

            // Highlight Current Node
            setNodes(nds => nds.map(n => {
                if (n.id === node.id) {
                    return {
                        ...n,
                        style: { ...n.style, border: '2px solid #3b82f6', boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)' }
                    };
                }
                return n;
            }));

            // Process Logic based on Node Type
            let outputData = inputData;

            if (node.type === 'textInput') {
                outputData = node.data.label; // Start with the text
                if (props.onLog) props.onLog(`Input received: "${outputData.substring(0, 30)}..."`, "info");
            }
            else if (node.type === 'prompt') {
                outputData = `Formatted Prompt: \n"${inputData}"`;
                if (props.onLog) props.onLog("Structuring data for LLM...", "info");
            }
            else if (node.type === 'llm') {
                if (props.onLog) props.onLog("Sending request to GPT-4 Engine...", "info");
                await new Promise(r => setTimeout(r, 800)); // Fake API delay

                const textLower = inputData.toLowerCase();
                if (textLower.includes('bad') || textLower.includes('hate') || textLower.includes('terrible') || textLower.includes('slow')) {
                    outputData = "AI Analysis: Sentiment is Negative. Customer is frustrated.";
                } else {
                    outputData = "AI Analysis: Sentiment is Positive. Customer satisfaction appears high.";
                }
                if (props.onLog) props.onLog("AI Response generated.", "success");
            }
            else if (node.type === 'condition') {
                outputData = inputData; // Pass through
                if (props.onLog) props.onLog("Evaluating condition rules...", "info");
            }
            else if (node.type === 'output') {
                if (props.onLog) props.onLog(`Final Output Displayed: ${outputData}`, "success");
                // Update final output on the node itself
                setNodes(nds => nds.map(n => {
                    if (n.id === node.id) {
                        return { ...n, data: { ...n.data, output: outputData } };
                    }
                    return n;
                }));
            }

            // Wait a bit to let user see the flow
            await new Promise(r => setTimeout(r, 600));

            // Find Next Nodes
            // We need to look up edges where source == node.id
            const connectedEdges = edges.filter(e => e.source === node.id);

            for (const edge of connectedEdges) {
                const targetNode = nodes.find(n => n.id === edge.target);
                if (targetNode) {
                    // Logic for Condition Node Splitting
                    if (node.type === 'condition') {
                        // Check which handle this edge is connected to
                        const isYesPath = edge.sourceHandle === 'yes';

                        // Mock Logic: If output contains "Positive", go Yes.
                        const decision = outputData.includes("Positive");

                        if (decision) {
                            if (props.onLog) props.onLog("Condition Met: Positive -> Routing to YES", "success");
                        } else {
                            if (props.onLog) props.onLog("Condition Met: Negative -> Routing to NO", "error");
                        }

                        if ((decision && isYesPath) || (!decision && !isYesPath)) {
                            queue.push({ node: targetNode, inputData: outputData });
                        }
                    } else {
                        queue.push({ node: targetNode, inputData: outputData });
                    }
                }
            }

            processQueue();
        };

        processQueue();
    };

    return (
        <header className="h-16 bg-slate-800 flex items-center justify-between px-6 shadow-md z-20 sticky top-0">
            <div className="flex items-center gap-2">
                <Sparkles className="text-blue-400 w-6 h-6" />
                <div className="flex flex-col">
                    <h1 className="text-white text-lg font-bold leading-none tracking-tight">AI Workflow <span className="font-light opacity-80">Builder</span></h1>
                </div>
            </div>

            <div className="flex items-center gap-4">
                {status === 'success' && (
                    <div className="flex items-center gap-1 text-emerald-400 text-sm font-medium animate-fade-in">
                        <CheckCircle className="w-4 h-4" />
                        <span>Analysis Complete</span>
                    </div>
                )}

                <button
                    onClick={handleRunAnalysis}
                    disabled={isRunning}
                    className={`flex items-center gap-2 px-5 py-2 rounded-md font-medium transition-all shadow-lg active:scale-95 ${isRunning
                        ? 'bg-slate-600 text-slate-300 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-500 text-white hover:shadow-blue-500/30'
                        }`}
                >
                    {isRunning ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        <>
                            <Play className="w-4 h-4 fill-current" />
                            Run Analysis
                        </>
                    )}
                </button>
            </div>
        </header>
    );
};

export default Navbar;
