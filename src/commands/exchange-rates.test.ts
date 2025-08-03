import { describe, it, expect, vi } from 'vitest';
import type { BackendExchangeRate } from '@/api/types';
import type { ExchangeRate } from '@/lib/types';

// Mock the adapter and environment
const mockAdapter = {
  getExchangeRates: vi.fn()
};

const mockGetRunEnv = () => 'BROWSER';
const mockLogger = {
  error: () => {}
};

// Mock the imports
vi.mock('@/adapters', () => ({
  getRunEnv: mockGetRunEnv,
  RUN_ENV: { BROWSER: 'BROWSER' },
  adapter: mockAdapter,
  logger: mockLogger
}));

describe('Exchange Rates Commands', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should transform backend exchange rates to frontend format', async () => {
    // Setup mock response
    mockAdapter.getExchangeRates.mockResolvedValue([
      {
        id: 'USD-EUR',
        base_currency: 'USD',
        target_currency: 'EUR',
        rate: 0.85,
        last_updated: '2024-01-15T10:30:00.000Z',
        source: 'ECB'
      },
      {
        id: 'USD-GBP',
        base_currency: 'USD',
        target_currency: 'GBP',
        rate: 0.73,
        last_updated: '2024-01-15T10:30:00.000Z',
        source: 'ECB'
      }
    ]);
    
    // Import the function after mocking
    const { getExchangeRates } = await import('./exchange-rates');
    
    const result = await getExchangeRates();
    
    expect(result).toEqual([
      {
        id: 'USD-EUR',
        fromCurrency: 'USD',
        toCurrency: 'EUR',
        rate: 0.85,
        source: 'ECB',
        timestamp: '2024-01-15T10:30:00.000Z'
      },
      {
        id: 'USD-GBP',
        fromCurrency: 'USD',
        toCurrency: 'GBP',
        rate: 0.73,
        source: 'ECB',
        timestamp: '2024-01-15T10:30:00.000Z'
      }
    ]);
  });

  it('should handle empty exchange rates array', async () => {
    // Setup mock response for empty array
    mockAdapter.getExchangeRates.mockResolvedValue([]);
    
    const { getExchangeRates } = await import('./exchange-rates');
    const result = await getExchangeRates();
    
    expect(result).toEqual([]);
  });
}); 