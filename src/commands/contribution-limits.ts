import { ContributionLimit, NewContributionLimit, DepositsCalculation } from '@/lib/types';
import { getRunEnv, RUN_ENV, adapter, logger } from '@/adapters';

export const getContributionLimit = async (): Promise<ContributionLimit[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return empty array
        console.warn('getContributionLimit not implemented for browser');
        return [];
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error fetching contribution limits.');
    throw error;
  }
};

export const createContributionLimit = async (
  newLimit: NewContributionLimit,
): Promise<ContributionLimit> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return mock object
        console.warn('createContributionLimit not implemented for browser');
        return {
          id: 'mock-' + Date.now(),
          ...newLimit,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error creating contribution limit.');
    throw error;
  }
};

export const updateContributionLimit = async (
  id: string,
  updatedLimit: NewContributionLimit,
): Promise<ContributionLimit> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return mock object
        console.warn('updateContributionLimit not implemented for browser');
        return {
          id,
          ...updatedLimit,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error updating contribution limit.');
    throw error;
  }
};

export const deleteContributionLimit = async (id: string): Promise<void> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return void
        console.warn('deleteContributionLimit not implemented for browser');
        return;
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error deleting contribution limit.');
    throw error;
  }
};

export const calculateDepositsForLimit = async (
  limitId: string,
): Promise<DepositsCalculation> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return empty calculation
        console.warn('calculateDepositsForLimit not implemented for browser');
        return {
          limit_id: limitId,
          total_deposits: 0,
          remaining_limit: 0,
          percentage_used: 0,
          deposits: []
        };
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error calculating deposits for contribution limit.');
    throw error;
  }
};

