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
  responseBody?: string;
  statusCode?: number;
  responseHeaders?: HeaderData;
}

interface StorageData {
  trackedHeaders: string[];
  headerValues: HeaderData;
  requestHistory: RequestLog[];
  monitorMode: 'all' | 'graphql' | 'rest';
}

// DOM Elements
const headersList = document.getElementById('headersList') as HTMLDivElement;
const historyList = document.getElementById('historyList') as HTMLDivElement;
const emptyState = document.getElementById('emptyState') as HTMLDivElement;
const historyEmpty = document.getElementById('historyEmpty') as HTMLDivElement;
const addKeyBtn = document.getElementById('addKeyBtn') as HTMLButtonElement;
const addFirstKeyBtn = document.getElementById(
  'addFirstKeyBtn'
) as HTMLButtonElement;
const copyBulkBtn = document.getElementById('copyBulkBtn') as HTMLButtonElement;
const darkModeBtn = document.getElementById('darkModeBtn') as HTMLButtonElement;
const addKeyModal = document.getElementById('addKeyModal') as HTMLDivElement;
const exportModal = document.getElementById('exportModal') as HTMLDivElement;
const keyNameInput = document.getElementById(
  'keyNameInput'
) as HTMLInputElement;
const cancelBtn = document.getElementById('cancelBtn') as HTMLButtonElement;
const saveKeyBtn = document.getElementById('saveKeyBtn') as HTMLButtonElement;
const searchInput = document.getElementById('searchInput') as HTMLInputElement;
const clearHistoryBtn = document.getElementById(
  'clearHistoryBtn'
) as HTMLButtonElement;
const historyCount = document.getElementById('historyCount') as HTMLSpanElement;

// Tab elements
const tabBtns = document.querySelectorAll('.tab-btn');
const currentTab = document.getElementById('currentTab') as HTMLDivElement;
const historyTab = document.getElementById('historyTab') as HTMLDivElement;

// Mode selector elements
const modeBtns = document.querySelectorAll('.mode-btn');

// Export buttons
const exportJsonBtn = document.getElementById(
  'exportJsonBtn'
) as HTMLButtonElement;
const exportCsvBtn = document.getElementById(
  'exportCsvBtn'
) as HTMLButtonElement;
const exportCurlBtn = document.getElementById(
  'exportCurlBtn'
) as HTMLButtonElement;
const closeExportBtn = document.getElementById(
  'closeExportBtn'
) as HTMLButtonElement;

// Request details modal elements
const requestDetailsModal = document.getElementById('requestDetailsModal') as HTMLDivElement;
const closeDetailsBtn = document.getElementById('closeDetailsBtn') as HTMLButtonElement;
const detailsType = document.getElementById('detailsType') as HTMLSpanElement;
const detailsMethod = document.getElementById('detailsMethod') as HTMLSpanElement;
const detailsStatus = document.getElementById('detailsStatus') as HTMLSpanElement;
const detailsTime = document.getElementById('detailsTime') as HTMLSpanElement;
const detailsUrl = document.getElementById('detailsUrl') as HTMLDivElement;
const detailsHeaders = document.getElementById('detailsHeaders') as HTMLPreElement;
const detailsRequest = document.getElementById('detailsRequest') as HTMLPreElement;
const detailsResponse = document.getElementById('detailsResponse') as HTMLPreElement;
const detailsResponseBody = document.getElementById('detailsResponseBody') as HTMLPreElement;

// Details tabs
const detailsTabBtns = document.querySelectorAll('.details-tab-btn');
const detailsHeadersTab = document.getElementById('detailsHeadersTab') as HTMLDivElement;
const detailsRequestTab = document.getElementById('detailsRequestTab') as HTMLDivElement;
const detailsResponseTab = document.getElementById('detailsResponseTab') as HTMLDivElement;
const detailsResponseBodyTab = document.getElementById('detailsResponseBodyTab') as HTMLDivElement;

// State
let currentData: StorageData = {
  trackedHeaders: [],
  headerValues: {},
  requestHistory: [],
  monitorMode: 'all',
};

let filteredHistory: RequestLog[] = [];
let currentDetailRequest: RequestLog | null = null;

// Initialize
async function init(): Promise<void> {
  await loadDarkMode();
  await loadData();
  renderHeaders();
  renderHistory();
  setupEventListeners();
}

// Load dark mode preference
async function loadDarkMode(): Promise<void> {
  const result = await chrome.storage.local.get(['darkMode']);
  if (result.darkMode) {
    document.body.classList.add('dark-mode');
  }
}

// Toggle dark mode
function toggleDarkMode(): void {
  const isDark = document.body.classList.toggle('dark-mode');
  chrome.storage.local.set({ darkMode: isDark });
}

// Load data from storage
async function loadData(): Promise<void> {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage(
      { type: 'GET_HEADERS' },
      (response: StorageData) => {
        currentData = response;
        filteredHistory = response.requestHistory || [];
        resolve();
      }
    );
  });
}

// Render headers list
function renderHeaders(): void {
  headersList.innerHTML = '';

  const { trackedHeaders, headerValues } = currentData;

  if (!trackedHeaders || trackedHeaders.length === 0) {
    emptyState.classList.add('show');
    headersList.style.display = 'none';
    return;
  }

  emptyState.classList.remove('show');
  headersList.style.display = 'block';

  trackedHeaders.forEach((headerName) => {
    const headerValue = headerValues[headerName];
    const item = createHeaderItem(headerName, headerValue);
    headersList.appendChild(item);
  });
}

// Render history list
function renderHistory(): void {
  historyList.innerHTML = '';

  if (!filteredHistory || filteredHistory.length === 0) {
    historyEmpty.style.display = 'flex';
    historyList.style.display = 'none';
    historyCount.textContent = '0';
    return;
  }

  historyEmpty.style.display = 'none';
  historyList.style.display = 'block';
  historyCount.textContent = filteredHistory.length.toString();

  filteredHistory.forEach((log) => {
    const item = createHistoryItem(log);
    historyList.appendChild(item);
  });
}

// Create a header item element
function createHeaderItem(name: string, value?: string): HTMLElement {
  const item = document.createElement('div');
  item.className = 'header-item';

  const hasValue = value && value.length > 0;
  const displayValue = hasValue ? value : 'No value yet';

  item.innerHTML = `
    <div class="header-row">
      <div class="header-info">
        <div class="header-name">${escapeHtml(name)}</div>
        <div class="header-value ${!hasValue ? 'no-value' : ''}">${escapeHtml(
    displayValue
  )}</div>
      </div>
      <div class="header-actions">
        <button class="icon-btn copy" data-header="${escapeHtml(
          name
        )}" title="Copy value" ${!hasValue ? 'disabled' : ''}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4V2C4 1.44772 4.44772 1 5 1H13C13.5523 1 14 1.44772 14 2V10C14 10.5523 13.5523 11 13 11H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            <rect x="2" y="5" width="9" height="10" rx="1" stroke="currentColor" stroke-width="1.5"/>
          </svg>
        </button>
        <button class="icon-btn delete" data-header="${escapeHtml(
          name
        )}" title="Delete header">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 4H14M12.6667 4V13.3333C12.6667 14 12 14.6667 11.3333 14.6667H4.66667C4 14.6667 3.33333 14 3.33333 13.3333V4M5.33333 4V2.66667C5.33333 2 6 1.33333 6.66667 1.33333H9.33333C10 1.33333 10.6667 2 10.6667 2.66667V4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  `;

  // Add event listeners
  const copyBtn = item.querySelector('.copy') as HTMLButtonElement;
  const deleteBtn = item.querySelector('.delete') as HTMLButtonElement;

  if (copyBtn && hasValue) {
    copyBtn.addEventListener('click', () => copyValue(name, value));
  }

  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => deleteHeader(name));
  }

  return item;
}

// Create history item element
function createHistoryItem(log: RequestLog): HTMLElement {
  const item = document.createElement('div');
  item.className = `history-item ${log.type.toLowerCase()}`;

  const time = formatTime(log.timestamp);
  const url = log.url.length > 60 ? log.url.substring(0, 60) + '...' : log.url;
  
  // Add status badge if available
  let statusBadge = '';
  if (log.statusCode) {
    const statusClass = log.statusCode < 300 ? 'success' : log.statusCode < 400 ? 'pending' : 'error';
    statusBadge = `<span class="history-status ${statusClass}">${log.statusCode}</span>`;
  }

  let headersHtml = '';
  for (const [key, value] of Object.entries(log.headers)) {
    const displayValue =
      value.length > 50 ? value.substring(0, 50) + '...' : value;
    headersHtml += `
      <div class="history-header-item">
        <span class="history-header-name">${escapeHtml(key)}:</span>
        <span class="history-header-value">${escapeHtml(displayValue)}</span>
      </div>
    `;
  }

  item.innerHTML = `
    <div class="history-meta">
      <span class="history-type ${log.type.toLowerCase()}">${log.type}</span>
      <span class="history-method">${log.method}</span>
      ${statusBadge}
      <span class="history-time">${time}</span>
    </div>
    <div class="history-url" title="${escapeHtml(log.url)}">${escapeHtml(
    url
  )}</div>
    ${headersHtml ? `<div class="history-headers">${headersHtml}</div>` : ''}
  `;
  
  // Add click handler to show details
  item.addEventListener('click', () => showRequestDetails(log));
  item.style.cursor = 'pointer';
  item.title = 'Click to view full details';

  return item;
}

// Format timestamp
function formatTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return `${seconds}s ago`;
}

// Copy a single header value
async function copyValue(name: string, value: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(value);

    // Show visual feedback
    const btn = document.querySelector(
      `[data-header="${name}"].copy`
    ) as HTMLButtonElement;
    if (btn) {
      btn.classList.add('copied');
      btn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8L6 11L13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;

      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4V2C4 1.44772 4.44772 1 5 1H13C13.5523 1 14 1.44772 14 2V10C14 10.5523 13.5523 11 13 11H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            <rect x="2" y="5" width="9" height="10" rx="1" stroke="currentColor" stroke-width="1.5"/>
          </svg>
        `;
      }, 1500);
    }
  } catch (err) {
    console.error('Failed to copy:', err);
  }
}

// Copy all headers in bulk
async function copyBulk(): Promise<void> {
  const { trackedHeaders, headerValues } = currentData;

  const lines = trackedHeaders
    .filter((name) => headerValues[name])
    .map((name) => `${name}:${headerValues[name]}`);

  if (lines.length === 0) {
    return;
  }

  const bulkText = lines.join('\n');

  try {
    await navigator.clipboard.writeText(bulkText);

    // Show visual feedback
    const originalText = copyBulkBtn.innerHTML;
    copyBulkBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M3 8L6 11L13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Copied!
    `;
    copyBulkBtn.style.background = '#dcfce7';
    copyBulkBtn.style.color = '#16a34a';

    setTimeout(() => {
      copyBulkBtn.innerHTML = originalText;
      copyBulkBtn.style.background = '';
      copyBulkBtn.style.color = '';
    }, 1500);
  } catch (err) {
    console.error('Failed to copy bulk:', err);
  }
}

// Delete a header
async function deleteHeader(name: string): Promise<void> {
  if (!confirm(`Delete header "${name}"?`)) {
    return;
  }

  chrome.runtime.sendMessage(
    { type: 'DELETE_HEADER', headerName: name },
    async (response) => {
      if (response.success) {
        await loadData();
        renderHeaders();
      }
    }
  );
}

// Show add key modal
function showAddKeyModal(): void {
  addKeyModal.classList.add('show');
  keyNameInput.value = '';
  keyNameInput.focus();
}

// Hide add key modal
function hideAddKeyModal(): void {
  addKeyModal.classList.remove('show');
}

// Save new header key
async function saveNewKey(): Promise<void> {
  const keyName = keyNameInput.value.trim();

  if (!keyName) {
    alert('Please enter a header name');
    return;
  }

  chrome.runtime.sendMessage(
    { type: 'ADD_HEADER', headerName: keyName },
    async (response) => {
      if (response.success) {
        hideAddKeyModal();
        await loadData();
        renderHeaders();
      } else {
        alert(response.error || 'Failed to add header');
      }
    }
  );
}

// Switch tabs
function switchTab(tabName: string): void {
  // Update tab buttons
  tabBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });

  // Update tab content
  if (tabName === 'current') {
    currentTab.classList.add('active');
    historyTab.classList.remove('active');
  } else if (tabName === 'history') {
    currentTab.classList.remove('active');
    historyTab.classList.add('active');
  }
}

// Switch monitor mode
function switchMode(mode: 'all' | 'graphql' | 'rest'): void {
  modeBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-mode') === mode);
  });

  chrome.runtime.sendMessage({ type: 'SET_MONITOR_MODE', mode }, () => {
    currentData.monitorMode = mode;
  });
}

// Filter history
function filterHistory(query: string): void {
  const lowerQuery = query.toLowerCase();

  filteredHistory = currentData.requestHistory.filter((log) => {
    const urlMatch = log.url.toLowerCase().includes(lowerQuery);
    const methodMatch = log.method.toLowerCase().includes(lowerQuery);
    const typeMatch = log.type.toLowerCase().includes(lowerQuery);
    const headerMatch = Object.entries(log.headers).some(
      ([key, value]) =>
        key.toLowerCase().includes(lowerQuery) ||
        value.toLowerCase().includes(lowerQuery)
    );

    return urlMatch || methodMatch || typeMatch || headerMatch;
  });

  renderHistory();
}

// Clear history
function clearHistory(): void {
  if (!confirm('Clear all request history?')) {
    return;
  }

  chrome.runtime.sendMessage({ type: 'CLEAR_HISTORY' }, async (response) => {
    if (response.success) {
      await loadData();
      renderHistory();
    }
  });
}

// Show request details modal
function showRequestDetails(log: RequestLog): void {
  currentDetailRequest = log;
  
  // Update meta information
  detailsType.textContent = log.type;
  detailsType.className = `history-type ${log.type.toLowerCase()}`;
  
  detailsMethod.textContent = log.method;
  detailsMethod.className = 'details-method';
  
  // Status
  if (log.statusCode) {
    const statusClass = log.statusCode < 300 ? 'success' : log.statusCode < 400 ? 'pending' : 'error';
    detailsStatus.textContent = `${log.statusCode}`;
    detailsStatus.className = `details-status ${statusClass}`;
    detailsStatus.style.display = 'inline-block';
  } else {
    detailsStatus.style.display = 'none';
  }
  
  detailsTime.textContent = formatTime(log.timestamp);
  detailsUrl.textContent = log.url;
  
  // Headers tab with syntax highlighting
  detailsHeaders.innerHTML = syntaxHighlightJSON(log.headers);
  
  // Request body tab
  if (log.requestBody) {
    try {
      // Clean up escaped newlines and format properly
      const cleanBody = log.requestBody.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\"/g, '"');
      const parsedBody = JSON.parse(cleanBody);
      detailsRequest.innerHTML = syntaxHighlightJSON(parsedBody);
    } catch {
      // If not JSON, display as plain text with proper line breaks
      const cleanText = log.requestBody.replace(/\\n/g, '\n').replace(/\\t/g, '  ');
      detailsRequest.innerHTML = `<span class="json-string">${escapeHtml(cleanText)}</span>`;
    }
  } else {
    detailsRequest.innerHTML = '<span class="json-null">No request body captured</span>';
  }
  
  // Response headers tab
  if (log.responseHeaders) {
    detailsResponse.innerHTML = syntaxHighlightJSON(log.responseHeaders);
  } else {
    detailsResponse.innerHTML = '<span class="json-null">No response headers captured</span>';
  }
  
  // Response body tab
  // Note: Chrome's webRequest API doesn't provide response body
  // This would require using chrome.debugger API or fetch interception
  if (log.responseBody) {
    try {
      // Clean up escaped newlines and format properly
      const cleanBody = log.responseBody.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\"/g, '"');
      const parsedBody = JSON.parse(cleanBody);
      detailsResponseBody.innerHTML = syntaxHighlightJSON(parsedBody);
    } catch {
      // If not JSON, display as plain text with proper line breaks
      const cleanText = log.responseBody.replace(/\\n/g, '\n').replace(/\\t/g, '  ');
      detailsResponseBody.innerHTML = `<span class="json-string">${escapeHtml(cleanText)}</span>`;
    }
  } else {
    detailsResponseBody.innerHTML = '<div style="color: #9ca3af; text-align: center; padding: 40px 20px; line-height: 1.6;"><div style="font-size: 32px; margin-bottom: 16px;">⚠️</div><div style="font-size: 14px; font-weight: 600; margin-bottom: 8px;">Response Body Not Available</div><div style="font-size: 12px; opacity: 0.8;">Chrome\'s webRequest API doesn\'t provide response bodies.<br>Use DevTools Network tab to inspect response payloads.</div></div>';
  }
  
  // Show modal
  requestDetailsModal.classList.add('show');
  
  // Reset to first tab
  switchDetailsTab('headers');
}

// Hide request details modal
function hideRequestDetails(): void {
  requestDetailsModal.classList.remove('show');
  currentDetailRequest = null;
}

// Switch details tabs
function switchDetailsTab(tabName: string): void {
  detailsTabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-details-tab') === tabName);
  });
  
  detailsHeadersTab.classList.toggle('active', tabName === 'headers');
  detailsRequestTab.classList.toggle('active', tabName === 'request');
  detailsResponseTab.classList.toggle('active', tabName === 'response');
  detailsResponseBodyTab.classList.toggle('active', tabName === 'responseBody');
}

// Format JSON with indentation
function formatJSON(obj: any): string {
  try {
    return JSON.stringify(obj, null, 2);
  } catch {
    return String(obj);
  }
}

// Syntax highlight JSON with improved VS Code-like highlighting
function syntaxHighlightJSON(obj: any): string {
  try {
    let json = JSON.stringify(obj, null, 2);
    
    // Escape HTML
    json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    
    // Apply syntax highlighting (order matters)
    // 1. Keys (property names)
    json = json.replace(/(&quot;([^&"]+)&quot;)(\s*):/g, '<span class="json-key">$1</span>$3<span class="json-punctuation">:</span>');
    
    // 2. String values (not keys)
    json = json.replace(/: (&quot;[^&]*&quot;)/g, ': <span class="json-string">$1</span>');
    json = json.replace(/\[\s*(&quot;[^&]*&quot;)/g, '[<span class="json-string">$1</span>');
    
    // 3. Numbers (including negative and decimals)
    json = json.replace(/: (-?\d+\.?\d*)/g, ': <span class="json-number">$1</span>');
    json = json.replace(/\[\s*(-?\d+\.?\d*)/g, '[<span class="json-number">$1</span>');
    
    // 4. Booleans
    json = json.replace(/: (true|false)/g, ': <span class="json-boolean">$1</span>');
    json = json.replace(/\[\s*(true|false)/g, '[<span class="json-boolean">$1</span>');
    
    // 5. Null
    json = json.replace(/: (null)/g, ': <span class="json-null">$1</span>');
    json = json.replace(/\[\s*(null)/g, '[<span class="json-null">$1</span>');
    
    // 6. Brackets and braces
    json = json.replace(/([\[\]{}])/g, '<span class="json-punctuation">$1</span>');
    json = json.replace(/(,)(?![^<]*>)/g, '<span class="json-punctuation">$1</span>');
    
    return json;
  } catch {
    return escapeHtml(String(obj));
  }
}

// Copy code block content
async function copyCodeBlock(target: string): Promise<void> {
  let text = '';
  
  if (target === 'headers' && currentDetailRequest) {
    text = JSON.stringify(currentDetailRequest.headers, null, 2);
  } else if (target === 'request' && currentDetailRequest?.requestBody) {
    text = currentDetailRequest.requestBody;
  } else if (target === 'response' && currentDetailRequest?.responseHeaders) {
    text = JSON.stringify(currentDetailRequest.responseHeaders, null, 2);
  } else if (target === 'responseBody' && currentDetailRequest?.responseBody) {
    text = currentDetailRequest.responseBody;
  }
  
  if (!text) {
    showMessage('Nothing to copy', 'error');
    return;
  }
  
  try {
    await navigator.clipboard.writeText(text);
    
    // Show visual feedback
    const btn = document.querySelector(`[data-copy-target="${target}"]`) as HTMLButtonElement;
    if (btn) {
      btn.classList.add('copied');
      setTimeout(() => btn.classList.remove('copied'), 1500);
    }
    
    showMessage('Copied to clipboard!', 'success');
  } catch (err) {
    console.error('Failed to copy:', err);
    showMessage('Failed to copy', 'error');
  }
}

// Show temporary message
function showMessage(message: string, type: 'success' | 'error'): void {
  const existingMsg = document.querySelector('.success-message, .error-message');
  if (existingMsg) existingMsg.remove();
  
  const msg = document.createElement('div');
  msg.className = type === 'success' ? 'success-message' : 'error-message';
  msg.textContent = message;
  
  const container = document.querySelector('.details-content') || document.querySelector('.container');
  container?.insertBefore(msg, container.firstChild);
  
  setTimeout(() => msg.remove(), 3000);
}

// Export functions
function exportAsJson(): void {
  const data = {
    trackedHeaders: currentData.trackedHeaders,
    headerValues: currentData.headerValues,
    requestHistory: currentData.requestHistory,
    exportedAt: new Date().toISOString(),
  };

  const json = JSON.stringify(data, null, 2);
  downloadFile('graph-gazer-export.json', json, 'application/json');
  hideExportModal();
}

function exportAsCsv(): void {
  let csv = 'Timestamp,Type,Method,URL,';

  // Get all unique header names
  const allHeaders = new Set<string>();
  currentData.requestHistory.forEach((log) => {
    Object.keys(log.headers).forEach((key) => allHeaders.add(key));
  });

  const headerNames = Array.from(allHeaders);
  csv += headerNames.join(',') + '\n';

  // Add data rows
  currentData.requestHistory.forEach((log) => {
    const time = new Date(log.timestamp).toISOString();
    const row = [
      time,
      log.type,
      log.method,
      `"${log.url}"`,
      ...headerNames.map((h) => `"${log.headers[h] || ''}"`),
    ];
    csv += row.join(',') + '\n';
  });

  downloadFile('graph-gazer-export.csv', csv, 'text/csv');
  hideExportModal();
}

function exportAsCurl(): void {
  if (currentData.requestHistory.length === 0) {
    alert('No requests in history to export');
    return;
  }

  const latestRequest = currentData.requestHistory[0];
  let curl = `curl -X ${latestRequest.method} "${latestRequest.url}"`;

  Object.entries(latestRequest.headers).forEach(([key, value]) => {
    curl += ` \\\n  -H "${key}: ${value}"`;
  });

  downloadFile('request.sh', curl, 'text/plain');
  hideExportModal();
}

function downloadFile(
  filename: string,
  content: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function showExportModal(): void {
  exportModal.classList.add('show');
}

function hideExportModal(): void {
  exportModal.classList.remove('show');
}

// Setup event listeners
function setupEventListeners(): void {
  // Header management
  addKeyBtn.addEventListener('click', showAddKeyModal);
  addFirstKeyBtn.addEventListener('click', showAddKeyModal);
  copyBulkBtn.addEventListener('click', copyBulk);
  cancelBtn.addEventListener('click', hideAddKeyModal);
  saveKeyBtn.addEventListener('click', saveNewKey);

  // Dark mode
  darkModeBtn.addEventListener('click', toggleDarkMode);

  // History
  clearHistoryBtn.addEventListener('click', clearHistory);
  searchInput.addEventListener('input', (e) => {
    filterHistory((e.target as HTMLInputElement).value);
  });

  // Tabs
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      if (tab) switchTab(tab);
    });
  });

  // Mode selector
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode') as 'all' | 'graphql' | 'rest';
      if (mode) switchMode(mode);
    });
  });

  // Set initial active mode
  const activeMode = currentData.monitorMode || 'all';
  modeBtns.forEach((btn) => {
    btn.classList.toggle(
      'active',
      btn.getAttribute('data-mode') === activeMode
    );
  });

  // Export
  exportJsonBtn.addEventListener('click', exportAsJson);
  exportCsvBtn.addEventListener('click', exportAsCsv);
  exportCurlBtn.addEventListener('click', exportAsCurl);
  closeExportBtn.addEventListener('click', hideExportModal);
  
  // Request details modal
  closeDetailsBtn.addEventListener('click', hideRequestDetails);
  
  // Details tabs
  detailsTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-details-tab');
      if (tab) switchDetailsTab(tab);
    });
  });
  
  // Copy code buttons
  document.querySelectorAll('.copy-code-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = (e.currentTarget as HTMLElement).getAttribute('data-copy-target');
      if (target) copyCodeBlock(target);
    });
  });

  // Enter key to save
  keyNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      saveNewKey();
    }
  });

  // Close modals on backdrop click
  addKeyModal.addEventListener('click', (e) => {
    if (e.target === addKeyModal) {
      hideAddKeyModal();
    }
  });

  exportModal.addEventListener('click', (e) => {
    if (e.target === exportModal) {
      hideExportModal();
    }
  });
  
  requestDetailsModal.addEventListener('click', (e) => {
    if (e.target === requestDetailsModal) {
      hideRequestDetails();
    }
  });

  // Listen for storage changes to update UI in real-time
  chrome.storage.onChanged.addListener(async () => {
    await loadData();
    renderHeaders();
    renderHistory();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const isCtrlCmd = e.ctrlKey || e.metaKey;

    if (isCtrlCmd && e.key === 'k') {
      e.preventDefault();
      searchInput.focus();
    }

    if (isCtrlCmd && e.key === 'n') {
      e.preventDefault();
      showAddKeyModal();
    }

    if (isCtrlCmd && e.shiftKey && e.key === 'C') {
      e.preventDefault();
      copyBulk();
    }

    if (isCtrlCmd && e.key === 'd') {
      e.preventDefault();
      toggleDarkMode();
    }

    if (isCtrlCmd && e.key === 'e') {
      e.preventDefault();
      showExportModal();
    }

    if (e.key === 'Escape') {
      hideAddKeyModal();
      hideExportModal();
      hideRequestDetails();
    }
  });

  // Add export button to header
  const exportBtn = document.createElement('button');
  exportBtn.className = 'btn btn-icon';
  exportBtn.title = 'Export data (Ctrl/Cmd+E)';
  exportBtn.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 3V13M10 13L7 10M10 13L13 10M17 17H3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
  exportBtn.addEventListener('click', showExportModal);

  const headerActions = document.querySelector('.header-actions');
  if (headerActions) {
    headerActions.insertBefore(exportBtn, addKeyBtn);
  }
}

// Escape HTML to prevent XSS
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initialize the popup
init();

export {};
