import { ActivityImport, ImportMappingData } from '@/lib/types';
import { getRunEnv, RUN_ENV, adapter, logger } from '@/adapters';


export const importActivities = async ({
  activities,
}: {
  activities: ActivityImport[];
}): Promise<ActivityImport[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return empty array
        console.warn('importActivities not implemented for browser');
        return [];
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error checking activities import.');
    throw error;
  }
};

export const checkActivitiesImport = async ({
  account_id,
  activities,
}: {
  account_id: string;
  activities: ActivityImport[];
}): Promise<ActivityImport[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return activities as-is
        console.warn('checkActivitiesImport not implemented for browser');
        return activities;
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error checking activities import.');
    throw error;
  }
};

export const getAccountImportMapping = async (accountId: string): Promise<ImportMappingData> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return empty mapping
        console.warn('getAccountImportMapping not implemented for browser');
        return {
          id: accountId,
          account_id: accountId,
          symbol_mappings: {},
          account_mappings: {},
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error fetching mapping.');
    throw error;
  }
};

export const saveAccountImportMapping = async (
  mapping: ImportMappingData,
): Promise<ImportMappingData> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // Mock implementation for browser - return mapping as-is
        console.warn('saveAccountImportMapping not implemented for browser');
        return mapping;
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error saving mapping.');
    throw error;
  }
};
