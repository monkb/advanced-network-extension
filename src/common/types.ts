export interface NetworkRequest {
  id: string;
  url: string;
  host: string;
  path: string;
  method: string;
  status: number;
  type: string;
  time: number;
  size: number;
  mimeType: string;
  startTime: number;
  isNextjs: boolean;
  request: chrome.devtools.network.Request;
}

export type RequestType = 'all' | 'fetch' | 'js' | 'css' | 'image' | 'media' | 'font' | 'doc' | 'websocket' | 'other';
