import React, { useState, useEffect } from 'react';
import { NetworkRequest } from '../../common/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RequestDetailProps {
  request: NetworkRequest;
  onClose: () => void;
}

const RequestDetail: React.FC<RequestDetailProps> = ({ request, onClose }) => {
  const [activeTab, setActiveTab] = useState<'headers' | 'payload' | 'response' | 'timing'>('headers');
  const [responseBody, setResponseBody] = useState<string | null>(null);
  const [isLoadingBody, setIsLoadingBody] = useState(false);

  useEffect(() => {
    if (activeTab === 'response' && !responseBody && !isLoadingBody) {
      setIsLoadingBody(true);
      request.request.getContent((content, encoding) => {
        setResponseBody(content || '');
        setIsLoadingBody(false);
      });
    }
  }, [activeTab, request, responseBody, isLoadingBody]);

  // Reset body when request changes
  useEffect(() => {
    setResponseBody(null);
    setIsLoadingBody(false);
  }, [request.id]);

  const renderHeaders = () => (
// ... existing code ...
    <ScrollArea className="h-full">
      <div className="space-y-6 p-4">
        <div>
          <h3 className="text-[11px] font-bold text-primary mb-2 uppercase tracking-tight">General</h3>
          <div className="grid grid-cols-[120px_1fr] text-[10px] gap-y-1.5 gap-x-2">
            <span className="text-muted-foreground font-medium">Request URL:</span>
            <span className="break-all text-foreground">{request.request.request.url}</span>
            <span className="text-muted-foreground font-medium">Request Method:</span>
            <span className="text-foreground">{request.request.request.method}</span>
            <span className="text-muted-foreground font-medium">Status Code:</span>
            <span className={cn(
              "font-bold",
              request.request.response.status >= 400 ? 'text-destructive' : 'text-green-500'
            )}>
              {request.request.response.status}
            </span>
          </div>
        </div>
        
        <div>
          <h3 className="text-[11px] font-bold text-primary mb-2 uppercase tracking-tight">Response Headers</h3>
          <div className="grid grid-cols-[150px_1fr] text-[10px] gap-y-1 gap-x-2">
            {request.request.response.headers.map((h, i) => (
              <React.Fragment key={i}>
                <span className="text-muted-foreground font-medium">{h.name}:</span>
                <span className="break-all text-foreground">{h.value}</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-bold text-primary mb-2 uppercase tracking-tight">Request Headers</h3>
          <div className="grid grid-cols-[150px_1fr] text-[10px] gap-y-1 gap-x-2">
            {request.request.request.headers.map((h, i) => (
              <React.Fragment key={i}>
                <span className="text-muted-foreground font-medium">{h.name}:</span>
                <span className="break-all text-foreground">{h.value}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </ScrollArea>
  );

  const renderPayload = () => {
    const postData = request.request.request.postData;
    if (!postData) return <div className="p-4 text-muted-foreground text-[10px]">No payload</div>;
    
    return (
      <ScrollArea className="h-full p-4">
        <pre className="text-[10px] bg-muted p-3 rounded-md break-all whitespace-pre-wrap font-mono border border-border">
          {postData.text}
        </pre>
      </ScrollArea>
    );
  };

  const renderResponse = () => {
    const isJson = request.request.response.content.mimeType.includes('json');
    let displayBody = responseBody;

    if (isJson && responseBody) {
      try {
        displayBody = JSON.stringify(JSON.parse(responseBody), null, 2);
      } catch (e) {
        // Keep original if parsing fails
      }
    }

    return (
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-border bg-muted/20">
          <div className="grid grid-cols-[100px_1fr] text-[10px] gap-1.5">
            <span className="text-muted-foreground font-medium">MIME Type:</span>
            <Badge variant="outline" className="w-fit text-[9px] h-4 py-0">{request.request.response.content.mimeType}</Badge>
            <span className="text-muted-foreground font-medium">Size:</span>
            <span className="text-foreground">{request.request.response.content.size.toLocaleString()} B</span>
          </div>
        </div>
        <div className="flex-1 overflow-hidden relative">
          {isLoadingBody ? (
            <div className="absolute inset-0 flex items-center justify-center bg-background/50">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <ScrollArea className="h-full">
              <div className="p-4">
                {displayBody ? (
                  <pre className="text-[10px] font-mono whitespace-pre-wrap break-all text-foreground bg-muted/30 p-3 rounded border border-border">
                    {displayBody}
                  </pre>
                ) : (
                  <div className="text-[10px] text-muted-foreground italic p-2 text-center">
                    No response body available
                  </div>
                )}
              </div>
            </ScrollArea>
          )}
        </div>
      </div>
    );
  };

  const renderTiming = () => (
    <div className="p-4 space-y-3">
      <div className="text-[11px] font-bold text-primary mb-4 uppercase tracking-tight">Timing Breakdown</div>
      <div className="space-y-2">
        <div className="flex justify-between items-center text-[10px] border-b border-border pb-1.5">
          <span className="text-muted-foreground">Wait:</span>
          <span className="text-foreground font-medium font-mono">{request.request.timings.wait.toFixed(2)} ms</span>
        </div>
        <div className="flex justify-between items-center text-[10px] border-b border-border pb-1.5">
          <span className="text-muted-foreground">Receive:</span>
          <span className="text-foreground font-medium font-mono">{request.request.timings.receive.toFixed(2)} ms</span>
        </div>
        <div className="flex justify-between items-center text-[10px] pt-1">
          <span className="text-primary font-bold">Total Time:</span>
          <span className="font-bold font-mono text-primary">{request.request.time.toFixed(2)} ms</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-card border-l border-border w-[450px] md:w-[650px] shadow-2xl relative">
      <div className="flex items-center justify-between px-2 bg-muted/40 h-9 border-b border-border shrink-0">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="w-full">
          <div className="flex items-center justify-between w-full">
            <TabsList className="h-7 p-0 bg-transparent gap-1">
              {(['headers', 'payload', 'response', 'timing'] as const).map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="h-7 px-3 text-[10px] font-medium capitalize data-[state=active]:bg-background data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 border-transparent"
                >
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-7 w-7 text-muted-foreground hover:text-foreground">
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        </Tabs>
      </div>
      <div className="flex-1 overflow-hidden">
        {activeTab === 'headers' && renderHeaders()}
        {activeTab === 'payload' && renderPayload()}
        {activeTab === 'response' && renderResponse()}
        {activeTab === 'timing' && renderTiming()}
      </div>
    </div>
  );
};

export default RequestDetail;
