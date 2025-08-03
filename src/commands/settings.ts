import { Settings } from '@/lib/types';
import { getRunEnv, RUN_ENV, adapter, logger } from '@/adapters';

export const getSettings = async (): Promise<Settings> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.getSettings();
        return {
          id: result.user_id,
          theme: result.theme,
          font: result.font_family,
          baseCurrency: result.base_currency,
          onboardingCompleted: true, // Assume completed if settings exist
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error fetching settings.');
    // Return default settings for web version
    return {
      id: 'default',
      theme: 'light',
      font: 'font-sans',
      baseCurrency: 'USD',
      onboardingCompleted: false,
    } as Settings;
  }
};

export const updateSettings = async (settingsUpdate: Settings): Promise<Settings> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.updateSettings({
          theme: settingsUpdate.theme,
          font_family: settingsUpdate.font,
          base_currency: settingsUpdate.baseCurrency,
        });
        return {
          id: result.user_id,
          theme: result.theme,
          font: result.font_family,
          baseCurrency: result.base_currency,
          onboardingCompleted: settingsUpdate.onboardingCompleted,
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error updating settings.');
    throw error;
  }
};

export const backupDatabase = async (): Promise<{ filename: string; data: Uint8Array }> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // For web version, we can export data as JSON
        const data = await adapter.exportData('activities', 'json');
        const uint8Array = new Uint8Array(await data.arrayBuffer());
        return { 
          filename: `wealthwatch-backup-${new Date().toISOString().split('T')[0]}.json`, 
          data: uint8Array 
        };
      default:
        throw new Error(`Unsupported environment for database backup`);
    }
  } catch (error) {
    logger.error('Error backing up database.');
    throw error;
  }
};