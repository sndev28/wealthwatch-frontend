import {
  AssetData,
  QuoteSummary,
  Asset,
  Quote,
  UpdateAssetProfile,
  MarketDataProviderInfo,
} from '@/lib/types';
import { getRunEnv, RUN_ENV, adapter, logger } from '@/adapters';

export const searchTicker = async (query: string): Promise<QuoteSummary[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          const results = await adapter.searchMarketData(query);
          return results;
        } catch (error) {
          logger.error('Error searching market data via adapter');
          return [];
        }
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error searching for ticker.');
    throw error;
  }
};

export const syncHistoryQuotes = async (): Promise<void> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          await adapter.syncMarketData();
          return;
        } catch (error) {
          logger.error('Error syncing market data via adapter');
          throw error;
        }
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error syncing history quotes.');
    throw error;
  }
};

export const getAssetData = async (assetId: string): Promise<AssetData> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          const asset = await adapter.getAsset(assetId);
          const quotes = await adapter.getAssetHistory(assetId);
          return {
            asset,
            quotes,
          };
        } catch (error) {
          logger.error('Error getting asset data via adapter');
          throw error;
        }
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error loading asset data.');
    throw error;
  }
};

export const updateAssetProfile = async (payload: UpdateAssetProfile): Promise<Asset> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          return await adapter.updateAsset(payload.symbol, payload);
        } catch (error) {
          logger.error('Error updating asset profile via adapter');
          throw error;
        }
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error updating asset profile.');
    throw error;
  }
};

export const updateAssetDataSource = async (symbol: string, dataSource: string): Promise<Asset> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          return await adapter.updateAssetDataSource(symbol, dataSource);
        } catch (error) {
          logger.error('Error updating asset data source via adapter');
          throw error;
        }
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error updating asset data source.');
    throw error;
  }
};

export const updateQuote = async (symbol: string, quote: Quote): Promise<void> => {
  try {
    const runEnv = getRunEnv();
    if (runEnv === RUN_ENV.BROWSER) {
      try {
        // Find the quote ID - this is a simplified approach
        // In a real implementation, you'd need to get the quote ID first
        const quoteId = `${symbol}-${quote.date}`;
        return await adapter.updateQuote(quoteId, quote);
      } catch (error) {
        logger.error('Error updating quote via adapter');
        throw error;
      }
    }
  } catch (error) {
    logger.error('Error updating quote');
    throw error;
  }
};

export const syncMarketData = async (symbols: string[], refetchAll: boolean): Promise<void> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          await adapter.syncMarketData(symbols);
          return;
        } catch (error) {
          logger.error('Error syncing market data via adapter');
          throw error;
        }
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error(`Error refreshing quotes for symbols: ${error}`);
    throw error;
  }
};

export const deleteQuote = async (id: string): Promise<void> => {
  try {
    const runEnv = getRunEnv();
    if (runEnv === RUN_ENV.BROWSER) {
      try {
        return await adapter.deleteQuote(id);
      } catch (error) {
        logger.error('Error deleting quote via adapter');
        throw error;
      }
    }
  } catch (error) {
    logger.error('Error deleting quote');
    throw error;
  }
};

export const getQuoteHistory = async (symbol: string): Promise<Quote[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          return await adapter.getQuotes(symbol);
        } catch (error) {
          logger.error('Error getting quote history via adapter');
          throw error;
        }
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error(`Error fetching quote history for symbol ${symbol}.`);
    throw error;
  }
};

export const getMarketDataProviders = async (): Promise<MarketDataProviderInfo[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          const providers = await adapter.getMarketDataProviders();
          return providers.map(provider => ({ name: provider, id: provider }));
        } catch (error) {
          logger.error('Error getting market data providers via adapter');
          throw error;
        }
      default:
        logger.error('Unsupported environment for getMarketDataProviders');
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error fetching market data providers.');
    throw error;
  }
};
