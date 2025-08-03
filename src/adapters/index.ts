import { httpAdapter } from './http.js';

export enum RUN_ENV {
  DESKTOP = 'desktop',
  MOBILE = 'mobile',
  BROWSER = 'browser',
  UNSUPPORTED = 'unsupported',
}

export const getRunEnv = (): RUN_ENV => {
  // For the web app, we always return BROWSER
  if (typeof window !== 'undefined' && window.indexedDB) {
    return RUN_ENV.BROWSER;
  }
  return RUN_ENV.UNSUPPORTED;
};

// Export the HTTP adapter as the main adapter
export const adapter = httpAdapter;

// Re-export types and functions from HTTP adapter
export * from './http.js';

// Mock event callbacks for compatibility
export type EventCallback<T = any> = (event: T) => void;
export type UnlistenFn = () => void;

// Mock file operations for web compatibility
export const openCsvFileDialog = async (): Promise<File | null> => {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      resolve(file || null);
    };
    input.click();
  });
};

export const saveFile = async (data: Blob, filename: string): Promise<void> => {
  const url = URL.createObjectURL(data);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Mock event listeners for compatibility
export const listenFileDropHover = (callback: EventCallback): Promise<UnlistenFn> => {
  return Promise.resolve(() => {});
};

export const listenFileDropCancelled = (callback: EventCallback): Promise<UnlistenFn> => {
  return Promise.resolve(() => {});
};

export const listenFileDrop = (callback: EventCallback<string[]>): Promise<UnlistenFn> => {
  return Promise.resolve(() => {});
};

export const listenPortfolioUpdateStart = (callback: EventCallback): Promise<UnlistenFn> => {
  return Promise.resolve(() => {});
};

export const listenPortfolioUpdateComplete = (callback: EventCallback): Promise<UnlistenFn> => {
  return Promise.resolve(() => {});
};

export const listenPortfolioUpdateError = (callback: EventCallback): Promise<UnlistenFn> => {
  return Promise.resolve(() => {});
};

// Mock logger for compatibility
export const logger = {
  info: (message: string) => console.log(message),
  error: (message: string) => console.error(message),
  warn: (message: string) => console.warn(message),
  debug: (message: string) => console.debug(message),
};

// Mock invoke function for compatibility
export const invokeTauri = async (command: string, args?: any): Promise<any> => {
  console.warn(`Tauri command ${command} not available in web version`);
  return Promise.resolve(null);
};

// Export legacy function names for compatibility
export const openCsvFileDialogTauri = openCsvFileDialog;
export const listenFileDropHoverTauri = listenFileDropHover;
export const listenFileDropTauri = listenFileDrop;
export const listenFileDropCancelledTauri = listenFileDropCancelled;
export const listenPortfolioUpdateStartTauri = listenPortfolioUpdateStart;
export const listenPortfolioUpdateCompleteTauri = listenPortfolioUpdateComplete;
export const listenPortfolioUpdateErrorTauri = listenPortfolioUpdateError;
export const openFileSaveDialogTauri = saveFile;