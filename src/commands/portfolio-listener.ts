import type { EventCallback, UnlistenFn } from '@/adapters';
import {
  getRunEnv,
  RUN_ENV,
  listenPortfolioUpdateStart as listenPortfolioUpdateStartBrowser,
  listenPortfolioUpdateComplete as listenPortfolioUpdateCompleteBrowser,
  listenPortfolioUpdateError as listenPortfolioUpdateErrorBrowser,
  listenFileDropHover as listenMarketSyncStartBrowser,
  listenFileDropCancelled as listenMarketSyncCompleteBrowser,
  logger,
} from '@/adapters';

// listenPortfolioUpdateStart
export const listenPortfolioUpdateStart = async <T>(handler: EventCallback<T>): Promise<UnlistenFn> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        return listenPortfolioUpdateStartBrowser(handler);
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error listen portfolio:update-start.');
    throw error;
  }
};

// listenPortfolioUpdateComplete
export const listenPortfolioUpdateComplete = async <T>(
  handler: EventCallback<T>,
): Promise<UnlistenFn> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        return listenPortfolioUpdateCompleteBrowser(handler);
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error listen portfolio:update-complete.');
    throw error;
  }
};

// listenPortfolioUpdateError
export const listenPortfolioUpdateError = async <T>(handler: EventCallback<T>): Promise<UnlistenFn> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        return listenPortfolioUpdateErrorBrowser(handler);
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error listen portfolio:update-error.');
    throw error;
  }
};

// listenMarketSyncStart
export const listenMarketSyncStart = async <T>(handler: EventCallback<T>): Promise<UnlistenFn> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        return listenMarketSyncStartBrowser(handler);
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error listen market:sync-start.');
    throw error;
  }
};

// listenMarketSyncComplete
export const listenMarketSyncComplete = async <T>(handler: EventCallback<T>): Promise<UnlistenFn> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        return listenMarketSyncCompleteBrowser(handler);
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error listen market:sync-complete.');
    throw error;
  }
};