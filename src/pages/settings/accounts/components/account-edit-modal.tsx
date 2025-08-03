import { Dialog, DialogContent } from '@/components/ui/dialog';
import { AccountForm } from './account-form';
import type { Account } from '@/lib/types';
import { useSettingsContext } from '@/lib/settings-provider';
import { convertLibAccountToFormData } from '@/lib/type-converters';

export interface AccountEditModalProps {
  account?: Account;
  open?: boolean;
  onClose?: () => void;
}

export function AccountEditModal({ account, open, onClose }: AccountEditModalProps) {
  const { settings } = useSettingsContext();
  const defaultValues = account 
    ? convertLibAccountToFormData(account)
    : {
        id: undefined,
        name: '',
        accountType: 'SECURITIES' as const,
        group: undefined,
        currency: settings?.baseCurrency || 'USD',
        isDefault: false,
        isActive: true,
      };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px]">
        <AccountForm 
          key={account?.id || 'new'} 
          defaultValues={defaultValues} 
          onSuccess={onClose} 
        />
      </DialogContent>
    </Dialog>
  );
}
