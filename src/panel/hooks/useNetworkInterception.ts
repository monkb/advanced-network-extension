import { useState, useEffect, useCallback } from 'react';
import { NetworkRequest } from '../../common/types';

export const useNetworkInterception = () => {
  const [requests, setRequests] = useState<NetworkRequest[]>([]);

  const getResourceType = (request: chrome.devtools.network.Request): string => {
    // Basic mapping of HAR resource types to our filter types
    const type = request._resourceType || 'other';
    return type.toLowerCase();
  };

  const parseUrl = (urlString: string) => {
    try {
      const url = new URL(urlString);
      const host = url.host;
      const path = url.pathname + url.search;
      const isNextjs = url.pathname.includes('_next/static') || 
                       url.pathname.includes('_rsc') || 
                       url.search.includes('_rsc');
      return { host, path, isNextjs };
    } catch (e) {
      return { host: 'unknown', path: urlString, isNextjs: false };
    }
  };

  const handleRequestFinished = useCallback((request: chrome.devtools.network.Request) => {
    const { host, path, isNextjs } = parseUrl(request.request.url);
    const newRequest: NetworkRequest = {
      id: Math.random().toString(36).substr(2, 9),
      url: request.request.url,
      host,
      path,
      method: request.request.method,
      status: request.response.status,
      type: getResourceType(request),
      time: request.time,
      size: request.response.content.size,
      mimeType: request.response.content.mimeType,
      startTime: new Date(request.startedDateTime).getTime(),
      isNextjs,
      request: request,
    };

    setRequests((prev) => [...prev, newRequest]);
  }, []);

  useEffect(() => {
    if (typeof chrome !== 'undefined' && chrome.devtools) {
      chrome.devtools.network.onRequestFinished.addListener(handleRequestFinished);
      
      // Initial list
      chrome.devtools.network.getHAR((harLog) => {
        const initialRequests = harLog.entries.map((entry) => {
          const req = entry as unknown as chrome.devtools.network.Request;
          const { host, path, isNextjs } = parseUrl(req.request.url);
          return {
            id: Math.random().toString(36).substr(2, 9),
            url: req.request.url,
            host,
            path,
            method: req.request.method,
            status: req.response.status,
            type: getResourceType(req),
            time: req.time,
            size: req.response.content.size,
            mimeType: req.response.content.mimeType,
            startTime: new Date(req.startedDateTime).getTime(),
            isNextjs,
            request: req,
          };
        });
        setRequests(initialRequests);
      });

      return () => {
        chrome.devtools.network.onRequestFinished.removeListener(handleRequestFinished);
      };
    }
  }, [handleRequestFinished]);

  const clearRequests = () => {
    setRequests([]);
  };

  return { requests, clearRequests };
};
