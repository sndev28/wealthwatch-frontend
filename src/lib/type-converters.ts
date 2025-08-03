import type { Account as LibAccount } from './types';
import type { Account as ApiAccount } from '../api/types';
import { AccountType } from './constants';

export function convertLibAccountToApiAccount(libAccount: LibAccount): ApiAccount {
  return {
    id: libAccount.id,
    user_id: '', // This will be set by the backend
    name: libAccount.name,
    account_type: libAccount.accountType,
    group_name: libAccount.group,
    currency: libAccount.currency,
    platform_id: libAccount.platformId,
    is_default: libAccount.isDefault,
    is_active: libAccount.isActive,
    created_at: libAccount.createdAt.toISOString(),
    updated_at: libAccount.updatedAt.toISOString(),
  };
}

export function convertApiAccountToLibAccount(apiAccount: ApiAccount): LibAccount {
  return {
    id: apiAccount.id,
    name: apiAccount.name,
    accountType: apiAccount.account_type as AccountType,
    group: apiAccount.group_name,
    balance: 0, // This needs to be calculated separately
    currency: apiAccount.currency,
    isDefault: apiAccount.is_default,
    isActive: apiAccount.is_active,
    createdAt: new Date(apiAccount.created_at),
    updatedAt: new Date(apiAccount.updated_at),
    platformId: apiAccount.platform_id,
  };
}

export function convertLibAccountToFormData(libAccount: LibAccount) {
  return {
    id: libAccount.id,
    name: libAccount.name,
    accountType: libAccount.accountType,
    group: libAccount.group,
    currency: libAccount.currency,
    isDefault: libAccount.isDefault,
    isActive: libAccount.isActive,
  };
} 