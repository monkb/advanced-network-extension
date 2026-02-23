import React, { useState, useMemo, useEffect } from 'react';
import { useNetworkInterception } from './hooks/useNetworkInterception';
import FilterBar from './components/FilterBar';
import NetworkTable from './components/NetworkTable';
import RequestDetail from './components/RequestDetail';
import { NetworkRequest, RequestType } from '../common/types';

const App: React.FC = () => {
  const { requests, clearRequests } = useNetworkInterception();
  const [selectedTypes, setSelectedTypes] = useState<RequestType[]>(['all']);
  const [selectedRequestId, setSelectedRequestId] = useState<string | undefined>();
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [hostFilter, setHostFilter] = useState('');

  // Sync theme with document class for shadcn UI
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const filteredRequests = useMemo(() => {
    let result = requests;

    // Filter by type
    if (!selectedTypes.includes('all')) {
      result = result.filter((req) => {
        // Chrome resource types normalization
        const type = req.type.toLowerCase();
        
        if (selectedTypes.includes('fetch') && (type === 'fetch' || type === 'xhr')) return true;
        if (selectedTypes.includes('js') && (type === 'js' || type === 'script')) return true;
        if (selectedTypes.includes('css') && (type === 'css' || type === 'stylesheet')) return true;
        if (selectedTypes.includes('doc') && (type === 'document' || type === 'doc')) return true;
        
        return selectedTypes.includes(type as RequestType);
      });
    }

    // Filter by host/path
    if (hostFilter) {
      const lowerSearchTerm = hostFilter.toLowerCase();
      result = result.filter((req) => 
        req.host.toLowerCase().includes(lowerSearchTerm) || 
        req.path.toLowerCase().includes(lowerSearchTerm)
      );
    }

    return result;
  }, [requests, selectedTypes, hostFilter]);

  const selectedRequest = useMemo(
    () => requests.find((r) => r.id === selectedRequestId),
    [requests, selectedRequestId]
  );

  const handleToggleType = (type: RequestType) => {
    if (type === 'all') {
      setSelectedTypes(['all']);
      return;
    }

    setSelectedTypes((prev) => {
      const withoutAll = prev.filter((t) => t !== 'all');
      if (withoutAll.includes(type)) {
        const next = withoutAll.filter((t) => t !== type);
        return next.length === 0 ? ['all'] : next;
      } else {
        return [...withoutAll, type];
      }
    });
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className={`flex flex-col h-screen bg-background text-foreground font-sans overflow-hidden ${theme}`}>
      <FilterBar
        selectedTypes={selectedTypes}
        onToggleType={handleToggleType}
        onClear={clearRequests}
        theme={theme}
        onToggleTheme={toggleTheme}
        searchTerm={hostFilter}
        onSearchTermChange={setHostFilter}
      />
      
      <div className="flex flex-1 overflow-hidden relative">
        <div className="flex-1 flex flex-col overflow-hidden">
          <NetworkTable
            data={filteredRequests}
            onSelectRequest={(req) => setSelectedRequestId(req.id)}
            selectedRequestId={selectedRequestId}
          />
        </div>

        {selectedRequest && (
          <div className="absolute inset-y-0 right-0 z-20 shadow-2xl">
            <RequestDetail
              request={selectedRequest}
              onClose={() => setSelectedRequestId(undefined)}
            />
          </div>
        )}
      </div>

      <footer className="h-6 bg-muted border-t border-border flex items-center px-2 text-[10px] text-muted-foreground">
        <span className="mr-4">{filteredRequests.length} requests</span>
        <span className="mr-4">{requests.length} total</span>
        <div className="flex-1" />
        <span>Advanced Network Extension v1.0.0</span>
      </footer>
    </div>
  );
};

export default App;
