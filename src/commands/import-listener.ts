import type { EventCallback, UnlistenFn } from '@/adapters';
import {
  getRunEnv,
  RUN_ENV,
  listenFileDropCancelled,
  listenFileDropHover,
  listenFileDrop,
  logger,
} from '@/adapters';

// listenImportFileDropHover
export const listenImportFileDropHover = async <T>(
  handler: EventCallback<T>,
): Promise<UnlistenFn> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        return listenFileDropHover(handler);
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error listen tauri://file-drop-hover.');
    throw error;
  }
};

// listenImportFileDrop
export const listenImportFileDrop = async <T>(handler: EventCallback<T>): Promise<UnlistenFn> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        return listenFileDrop(handler);
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error listen tauri://file-drop.');
    throw error;
  }
};

// listenImportFileDropCancelled
export const listenImportFileDropCancelled = async <T>(
  handler: EventCallback<T>,
): Promise<UnlistenFn> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        return listenFileDropCancelled(handler);
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error listen tauri://file-drop-cancelled.');
    throw error;
  }
};

export type { UnlistenFn };
