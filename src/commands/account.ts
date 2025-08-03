import z from 'zod';
import { Account as ApiAccount } from '@/api/types';
import { Account as LibAccount } from '@/lib/types';
import { newAccountSchema } from '@/lib/schemas';
import { getRunEnv, RUN_ENV, adapter, logger } from '@/adapters';
import { convertApiAccountToLibAccount } from '@/lib/type-converters';

type NewAccount = z.infer<typeof newAccountSchema>;

export const getAccounts = async (): Promise<LibAccount[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.getAccounts();
        return (result.data || []).map(convertApiAccountToLibAccount);
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error fetching accounts.');
    throw error;
  }
};

export const createAccount = async (account: NewAccount): Promise<LibAccount> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const createData: any = {
          name: account.name,
          account_type: account.accountType,
          group_name: account.group,
          is_default: account.isDefault,
          is_active: account.isActive,
        };
        
        if (account.currency) {
          createData.currency = account.currency;
        }
        
        const result = await adapter.createAccount(createData);
        return convertApiAccountToLibAccount(result);
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error creating account.');
    throw error;
  }
};

export const updateAccount = async (account: NewAccount): Promise<LibAccount> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        if (!account.id) {
          throw new Error('Account ID is required for update');
        }
        const updateData: any = {
          name: account.name,
          account_type: account.accountType,
          group_name: account.group,
          is_default: account.isDefault,
          is_active: account.isActive,
        };
        
        if (account.currency) {
          updateData.currency = account.currency;
        }
        
        const result = await adapter.updateAccount(account.id, updateData);
        return convertApiAccountToLibAccount(result);
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error updating account.');
    throw error;
  }
};

export const deleteAccount = async (accountId: string): Promise<void> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        await adapter.deleteAccount(accountId);
        return;
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error deleting account.');
    throw error;
  }
};