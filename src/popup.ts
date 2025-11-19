// Types
interface HeaderData {
  [key: string]: string;
}

interface StorageData {
  trackedHeaders: string[];
  headerValues: HeaderData;
}

// DOM Elements
const headersList = document.getElementById('headersList') as HTMLDivElement;
const emptyState = document.getElementById('emptyState') as HTMLDivElement;
const addKeyBtn = document.getElementById('addKeyBtn') as HTMLButtonElement;
const addFirstKeyBtn = document.getElementById('addFirstKeyBtn') as HTMLButtonElement;
const copyBulkBtn = document.getElementById('copyBulkBtn') as HTMLButtonElement;
const addKeyModal = document.getElementById('addKeyModal') as HTMLDivElement;
const keyNameInput = document.getElementById('keyNameInput') as HTMLInputElement;
const cancelBtn = document.getElementById('cancelBtn') as HTMLButtonElement;
const saveKeyBtn = document.getElementById('saveKeyBtn') as HTMLButtonElement;

// State
let currentData: StorageData = {
  trackedHeaders: [],
  headerValues: {}
};

// Initialize
async function init(): Promise<void> {
  await loadData();
  renderHeaders();
  setupEventListeners();
}

// Load data from storage
async function loadData(): Promise<void> {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ type: 'GET_HEADERS' }, (response: StorageData) => {
      currentData = response;
      resolve();
    });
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
        <div class="header-value ${!hasValue ? 'no-value' : ''}">${escapeHtml(displayValue)}</div>
      </div>
      <div class="header-actions">
        <button class="icon-btn copy" data-header="${escapeHtml(name)}" title="Copy value" ${!hasValue ? 'disabled' : ''}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4V2C4 1.44772 4.44772 1 5 1H13C13.5523 1 14 1.44772 14 2V10C14 10.5523 13.5523 11 13 11H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            <rect x="2" y="5" width="9" height="10" rx="1" stroke="currentColor" stroke-width="1.5"/>
          </svg>
        </button>
        <button class="icon-btn delete" data-header="${escapeHtml(name)}" title="Delete header">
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

// Copy a single header value
async function copyValue(name: string, value: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(value);
    
    // Show visual feedback
    const btn = document.querySelector(`[data-header="${name}"].copy`) as HTMLButtonElement;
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
    .filter(name => headerValues[name])
    .map(name => `${name}:${headerValues[name]}`);
  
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

// Setup event listeners
function setupEventListeners(): void {
  addKeyBtn.addEventListener('click', showAddKeyModal);
  addFirstKeyBtn.addEventListener('click', showAddKeyModal);
  copyBulkBtn.addEventListener('click', copyBulk);
  cancelBtn.addEventListener('click', hideAddKeyModal);
  saveKeyBtn.addEventListener('click', saveNewKey);
  
  // Enter key to save
  keyNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      saveNewKey();
    }
  });
  
  // Close modal on backdrop click
  addKeyModal.addEventListener('click', (e) => {
    if (e.target === addKeyModal) {
      hideAddKeyModal();
    }
  });
  
  // Listen for storage changes to update UI in real-time
  chrome.storage.onChanged.addListener(async () => {
    await loadData();
    renderHeaders();
  });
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
