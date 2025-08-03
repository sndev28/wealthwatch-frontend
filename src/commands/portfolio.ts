import { getRunEnv, RUN_ENV, adapter, logger } from '@/adapters';
import {
  Holding,
  IncomeSummary,
  AccountValuation,
  PerformanceMetrics,
  SimplePerformanceMetrics,
} from '@/lib/types';

export const updatePortfolio = async (): Promise<void> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        await adapter.recalculatePortfolio();
        return;
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error updating portfolio.');
    throw error;
  }
};

export const recalculatePortfolio = async (): Promise<void> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        await adapter.recalculatePortfolio();
        return;
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error recalculating portfolio.');
    throw error;
  }
};

export const getHoldings = async (accountId: string): Promise<Holding[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.getPortfolioHoldings(accountId);
        return result.map(holding => ({
          id: holding.id,
          symbol: holding.symbol,
          symbolName: holding.asset_name || holding.symbol,
          holding: holding.quantity,
          holdingType: holding.asset_type || 'STOCK',
          averagePrice: holding.cost_basis / holding.quantity,
          currentPrice: holding.market_value / holding.quantity,
          marketValue: holding.market_value,
          marketValueInBase: holding.market_value,
          bookValue: holding.cost_basis,
          bookValueInBase: holding.cost_basis,
          performance: {
            totalGainValue: holding.unrealized_gain,
            totalGainPercent: holding.unrealized_gain_percent,
            dayGainValue: 0,
            dayGainPercent: 0,
            currency: holding.currency,
          },
          currency: holding.currency,
          baseCurrency: holding.currency,
          exchangeRate: 1,
          sectors: holding.sectors || [],
          countries: holding.countries || [],
          marketDataSource: 'API',
          assetClass: holding.asset_class || 'EQUITY',
          assetSubClass: holding.asset_class || 'STOCK',
          accountId: holding.account_id,
          updatedAt: new Date().toISOString(),
        }));
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error fetching holdings.');
    throw error;
  }
};

export const getIncomeSummary = async (): Promise<IncomeSummary[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.getPortfolioIncome();
        return result.map(item => ({
          id: item.date,
          date: item.date,
          income: item.value || 0,
          currency: 'USD',
          symbol: '',
          account: '',
        }));
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error fetching income summary.');
    throw error;
  }
};

export const getHistoricalValuations = async (
  accountId?: string,
  startDate?: string,
  endDate?: string,
): Promise<AccountValuation[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.getPortfolioPerformance(accountId, startDate, endDate);
        return result.map(item => ({
          id: item.date,
          accountId: accountId || 'all',
          date: item.date,
          totalValue: item.value,
          marketValue: item.value,
          bookCost: item.value - item.gain,
          availableCash: 0,
          netDeposits: 0,
          currency: 'USD',
          baseCurrency: 'USD',
          exchangeRate: 1,
          calculatedAt: new Date().toISOString(),
        }));
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error fetching historical valuations.');
    throw error;
  }
};

export const calculatePerformanceHistory = async (
  itemType: 'account' | 'symbol',
  itemId: string,
  startDate: string,
  endDate: string,
): Promise<PerformanceMetrics> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.getPortfolioPerformance(
          itemType === 'account' ? itemId : undefined,
          startDate,
          endDate
        );
        
        return {
          id: itemId,
          itemType,
          itemId,
          startDate,
          endDate,
          totalReturn: result.reduce((sum, item) => sum + item.gain, 0),
          totalReturnPercent: result.reduce((sum, item) => sum + item.gain_percent, 0) / result.length,
          annualizedReturn: 0, // Would need to calculate
          volatility: 0, // Would need to calculate
          sharpeRatio: 0, // Would need to calculate
          maxDrawdown: 0, // Would need to calculate
          currency: 'USD',
          data: result,
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error calculating performance history.');
    throw error;
  }
};

interface CalculatePerformanceSummaryArgs {
  itemType: 'account' | 'symbol';
  itemId: string;
  startDate?: string | null;
  endDate?: string | null;
}

export const calculatePerformanceSummary = async ({
  itemType,
  itemId,
  startDate,
  endDate,
}: CalculatePerformanceSummaryArgs): Promise<PerformanceMetrics> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.getPortfolioPerformance(
          itemType === 'account' ? itemId : undefined,
          startDate || undefined,
          endDate || undefined
        );
        
        return {
          id: itemId,
          itemType,
          itemId,
          startDate: startDate || '',
          endDate: endDate || '',
          totalReturn: result.reduce((sum, item) => sum + item.gain, 0),
          totalReturnPercent: result.reduce((sum, item) => sum + item.gain_percent, 0) / result.length,
          annualizedReturn: 0, // Would need to calculate
          volatility: 0, // Would need to calculate
          sharpeRatio: 0, // Would need to calculate
          maxDrawdown: 0, // Would need to calculate
          currency: 'USD',
          data: result,
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error calculating performance summary.');
    throw error;
  }
};

export const calculateAccountsSimplePerformance = async (
  accountIds: string[],
): Promise<SimplePerformanceMetrics[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const results = await Promise.all(
          accountIds.map(async (accountId) => {
            const summary = await adapter.getPortfolioSummary(accountId);
            return {
              id: accountId,
              totalValue: summary.total_value,
              totalGainValue: summary.total_gain,
              totalGainPercent: summary.total_gain_percent,
              dayGainValue: 0, // Would need to calculate
              dayGainPercent: 0, // Would need to calculate
              currency: summary.currency,
            };
          })
        );
        return results;
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error calculating simple performance for accounts.');
    throw error;
  }
};

export const getHolding = async (
  accountId: string,
  assetId: string
): Promise<Holding | null> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const holdings = await adapter.getPortfolioHoldings(accountId);
        const holding = holdings.find(h => h.asset_id === assetId);
        
        if (!holding) {
          return null;
        }
        
        return {
          id: holding.id,
          symbol: holding.symbol,
          symbolName: holding.asset_name || holding.symbol,
          holding: holding.quantity,
          holdingType: holding.asset_type || 'STOCK',
          averagePrice: holding.cost_basis / holding.quantity,
          currentPrice: holding.market_value / holding.quantity,
          marketValue: holding.market_value,
          marketValueInBase: holding.market_value,
          bookValue: holding.cost_basis,
          bookValueInBase: holding.cost_basis,
          performance: {
            totalGainValue: holding.unrealized_gain,
            totalGainPercent: holding.unrealized_gain_percent,
            dayGainValue: 0,
            dayGainPercent: 0,
            currency: holding.currency,
          },
          currency: holding.currency,
          baseCurrency: holding.currency,
          exchangeRate: 1,
          sectors: holding.sectors || [],
          countries: holding.countries || [],
          marketDataSource: 'API',
          assetClass: holding.asset_class || 'EQUITY',
          assetSubClass: holding.asset_class || 'STOCK',
          accountId: holding.account_id,
          updatedAt: new Date().toISOString(),
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error(`Error fetching holding for asset ${assetId} in account ${accountId}.`);
    throw error;
  }
};