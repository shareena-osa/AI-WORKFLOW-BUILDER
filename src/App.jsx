import React, { useState } from 'react';
import { ReactFlowProvider } from 'reactflow';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import WorkflowEditor from './components/WorkflowEditor';
import LogPanel from './components/LogPanel';

function App() {
  const [logs, setLogs] = useState([]);

  const addLog = (message, type = 'info') => {
    const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs(prev => [...prev, { message, type, time }]);
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-50 relative">
      <ReactFlowProvider>
        <Navbar onLog={addLog} />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <WorkflowEditor />
        </div>
        <LogPanel logs={logs} />
      </ReactFlowProvider>
    </div>
  );
}

export default App;
