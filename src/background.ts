// Types
interface HeaderData {
  [key: string]: string;
}

interface RequestLog {
  id: string;
  timestamp: number;
  url: string;
  method: string;
  type: 'GraphQL' | 'REST' | 'Other';
  headers: HeaderData;
  requestBody?: string;
}

interface StorageData {
  trackedHeaders: string[];
  headerValues: HeaderData;
  requestHistory: RequestLog[];
  monitorMode: 'all' | 'graphql' | 'rest'; // New: filter mode
  maxHistorySize: number;
}

// Initialize default tracked headers
const DEFAULT_HEADERS = ['Authorization', 'x-workspace-secret-id'];
const MAX_HISTORY_SIZE = 100; // Store last 100 requests

// Initialize storage with default headers
async function initializeStorage(): Promise<void> {
  const result = await chrome.storage.local.get([
    'trackedHeaders',
    'headerValues',
    'requestHistory',
    'monitorMode',
    'maxHistorySize'
  ]);
  
  if (!result.trackedHeaders) {
    await chrome.storage.local.set({
      trackedHeaders: DEFAULT_HEADERS,
      headerValues: {},
      requestHistory: [],
      monitorMode: 'all',
      maxHistorySize: MAX_HISTORY_SIZE
    });
  }
}

// Determine request type
function getRequestType(url: string, method: string, requestBody?: string): 'GraphQL' | 'REST' | 'Other' {
  // Check for GraphQL
  if (url.includes('/graphql') || url.includes('/gql') || url.includes('graphql')) {
    return 'GraphQL';
  }
  
  // Check for REST API patterns
  if (url.includes('/api/') || url.includes('/v1/') || url.includes('/v2/') ||
      url.match(/\/api\/[^/]+/) || method === 'GET' || method === 'POST' || 
      method === 'PUT' || method === 'DELETE' || method === 'PATCH') {
    return 'REST';
  }
  
  return 'Other';
}

// Check if request should be monitored based on mode
function shouldMonitorRequest(requestType: 'GraphQL' | 'REST' | 'Other', mode: string): boolean {
  if (mode === 'all') return requestType === 'GraphQL' || requestType === 'REST';
  if (mode === 'graphql') return requestType === 'GraphQL';
  if (mode === 'rest') return requestType === 'REST';
  return false;
}

// Extract headers from request
function extractHeaders(details: chrome.webRequest.WebRequestHeadersDetails): void {
  const { requestHeaders, url, method } = details;
  
  if (!requestHeaders) return;
  
  // Determine request type
  const requestType = getRequestType(url, method);
  
  // Get settings from storage
  chrome.storage.local.get([
    'trackedHeaders',
    'headerValues',
    'requestHistory',
    'monitorMode',
    'maxHistorySize'
  ], (result) => {
    const monitorMode = result.monitorMode || 'all';
    
    // Check if we should monitor this request
    if (!shouldMonitorRequest(requestType, monitorMode)) return;
    
    const trackedHeaders = (result.trackedHeaders as string[]) || DEFAULT_HEADERS;
    const headerValues = (result.headerValues as HeaderData) || {};
    const requestHistory = (result.requestHistory as RequestLog[]) || [];
    const maxHistorySize = result.maxHistorySize || MAX_HISTORY_SIZE;
    
    let updated = false;
    const capturedHeaders: HeaderData = {};
    
    // Extract tracked header values
    for (const header of requestHeaders) {
      const headerName = header.name;
      const headerValue = header.value || '';
      
      // Check if this header is being tracked (case-insensitive)
      const trackedHeader = trackedHeaders.find(
        tracked => tracked.toLowerCase() === headerName.toLowerCase()
      );
      
      if (trackedHeader && headerValue) {
        capturedHeaders[trackedHeader] = headerValue;
        
        // Update only if value changed
        if (headerValues[trackedHeader] !== headerValue) {
          headerValues[trackedHeader] = headerValue;
          updated = true;
        }
      }
    }
    
    // Add to request history if we captured any headers
    if (Object.keys(capturedHeaders).length > 0) {
      const logEntry: RequestLog = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: Date.now(),
        url: url,
        method: method,
        type: requestType,
        headers: capturedHeaders
      };
      
      // Add to history and limit size
      requestHistory.unshift(logEntry);
      if (requestHistory.length > maxHistorySize) {
        requestHistory.splice(maxHistorySize);
      }
      
      updated = true;
    }
    
    if (updated) {
      chrome.storage.local.set({ headerValues, requestHistory });
      console.log(`${requestType} request captured:`, url);
    }
  });
}

// Set up web request listener
chrome.webRequest.onBeforeSendHeaders.addListener(
  extractHeaders,
  { urls: ['<all_urls>'] },
  ['requestHeaders', 'extraHeaders']
);

// Initialize on install
chrome.runtime.onInstalled.addListener(() => {
  initializeStorage();
  console.log('Graph Gazer extension installed');
});

// Initialize on startup
initializeStorage();

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_HEADERS') {
    chrome.storage.local.get([
      'trackedHeaders',
      'headerValues',
      'requestHistory',
      'monitorMode'
    ], (result) => {
      sendResponse(result);
    });
    return true; // Keep channel open for async response
  }
  
  if (message.type === 'ADD_HEADER') {
    chrome.storage.local.get(['trackedHeaders'], async (result) => {
      const trackedHeaders = result.trackedHeaders || [];
      if (!trackedHeaders.includes(message.headerName)) {
        trackedHeaders.push(message.headerName);
        await chrome.storage.local.set({ trackedHeaders });
        sendResponse({ success: true });
      } else {
        sendResponse({ success: false, error: 'Header already exists' });
      }
    });
    return true;
  }
  
  if (message.type === 'DELETE_HEADER') {
    chrome.storage.local.get(['trackedHeaders', 'headerValues'], async (result) => {
      const trackedHeaders = result.trackedHeaders || [];
      const headerValues = result.headerValues || {};
      
      const index = trackedHeaders.indexOf(message.headerName);
      if (index > -1) {
        trackedHeaders.splice(index, 1);
        delete headerValues[message.headerName];
        
        await chrome.storage.local.set({ trackedHeaders, headerValues });
        sendResponse({ success: true });
      } else {
        sendResponse({ success: false, error: 'Header not found' });
      }
    });
    return true;
  }
  
  if (message.type === 'SET_MONITOR_MODE') {
    chrome.storage.local.set({ monitorMode: message.mode }, () => {
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (message.type === 'CLEAR_HISTORY') {
    chrome.storage.local.set({ requestHistory: [] }, () => {
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (message.type === 'GET_HISTORY') {
    chrome.storage.local.get(['requestHistory'], (result) => {
      sendResponse({ history: result.requestHistory || [] });
    });
    return true;
  }
});

export {};
