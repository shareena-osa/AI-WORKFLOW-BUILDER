import React, { useRef, useEffect } from 'react';
import { Terminal, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

const LogPanel = ({ logs }) => {
    const endRef = useRef(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    if (logs.length === 0) return null;

    return (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[600px] max-h-48 bg-slate-900 rounded-lg shadow-2xl border border-slate-700 flex flex-col overflow-hidden z-50 animate-slide-up">
            <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Terminal className="w-3 h-3 text-blue-400" />
                    <span className="text-xs font-mono text-slate-300">System Activity Log</span>
                </div>
                <span className="text-[10px] text-slate-500">{logs.length} events</span>
            </div>

            <div className="p-3 overflow-y-auto font-mono text-xs space-y-2">
                {logs.map((log, i) => (
                    <div key={i} className="flex items-start gap-3 animate-fade-in">
                        <span className="text-slate-600 min-w-[50px]">{log.time}</span>
                        <div className="flex-1">
                            {log.type === 'info' && <span className="text-blue-400 mr-2">ℹ</span>}
                            {log.type === 'success' && <span className="text-emerald-400 mr-2">✓</span>}
                            {log.type === 'error' && <span className="text-red-400 mr-2">✗</span>}
                            <span className="text-slate-300">{log.message}</span>
                        </div>
                    </div>
                ))}
                <div ref={endRef} />
            </div>
        </div>
    );
};

export default LogPanel;
