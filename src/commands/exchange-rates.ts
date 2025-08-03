import type { ExchangeRate } from '@/lib/types';
import type { BackendExchangeRate } from '@/api/types';
import { getRunEnv, RUN_ENV, adapter, logger } from '@/adapters';

export const getExchangeRates = async (): Promise<ExchangeRate[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          const response = await adapter.getExchangeRates();
          // Transform the backend response from snake_case to camelCase
          return response.map((rate: BackendExchangeRate) => ({
            id: rate.id,
            fromCurrency: rate.base_currency,
            toCurrency: rate.target_currency,
            rate: rate.rate,
            source: rate.source,
            timestamp: rate.last_updated,
          }));
        } catch (error) {
          logger.error('Error getting exchange rates via adapter');
          return [];
        }
      default:
        throw new Error('Unsupported environment');
    }
  } catch (error) {
    logger.error('Error fetching exchange rates.');
    return [];
  }
};

export const updateExchangeRate = async (updatedRate: ExchangeRate): Promise<ExchangeRate> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          // Extract from/to currencies from the rate object
          const fromCurrency = updatedRate.fromCurrency;
          const toCurrency = updatedRate.toCurrency;
          const rate = updatedRate.rate;
          
          await adapter.updateExchangeRate(fromCurrency, toCurrency, rate);
          return updatedRate;
        } catch (error) {
          logger.error('Error updating exchange rate via adapter');
          throw error;
        }
      default:
        throw new Error('Unsupported environment');
    }
  } catch (error) {
    logger.error('Error updating exchange rate.');
    throw error;
  }
};

export const addExchangeRate = async (newRate: Omit<ExchangeRate, 'id'>): Promise<ExchangeRate> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        try {
          // Extract from/to currencies from the rate object
          const fromCurrency = newRate.fromCurrency;
          const toCurrency = newRate.toCurrency;
          const rate = newRate.rate;
          
          await adapter.updateExchangeRate(fromCurrency, toCurrency, rate);
          return {
            id: 'mock-' + Date.now(),
            ...newRate,
            timestamp: new Date().toISOString()
          };
        } catch (error) {
          logger.error('Error adding exchange rate via adapter');
          throw error;
        }
      default:
        throw new Error('Unsupported environment');
    }
  } catch (error) {
    logger.error('Error adding exchange rate.');
    throw error;
  }
};

export const deleteExchangeRate = async (rateId: string): Promise<void> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return void
        console.warn('deleteExchangeRate not implemented for browser');
        return;
      default:
        throw new Error('Unsupported environment');
    }
  } catch (error) {
    logger.error('Error deleting exchange rate.');
    throw error;
  }
};
