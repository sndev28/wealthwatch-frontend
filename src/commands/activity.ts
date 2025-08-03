import { Activity, ActivityCreate, ActivityDetails, ActivitySearchResponse, ActivityUpdate } from '@/lib/types';
import { getRunEnv, RUN_ENV, adapter, logger } from '@/adapters';
import type { Activity as ApiActivity, CreateActivityRequest, UpdateActivityRequest } from '@/api/types';

// Helper function to convert API Activity to frontend ActivityDetails
const mapApiActivityToActivityDetails = (apiActivity: ApiActivity): ActivityDetails => {
  return {
    id: apiActivity.id,
    activityType: apiActivity.activity_type as any,
    date: new Date(apiActivity.activity_date),
    quantity: apiActivity.quantity || 0,
    unitPrice: apiActivity.unit_price || 0,
    amount: apiActivity.amount || 0,
    fee: apiActivity.fee,
    currency: apiActivity.currency,
    isDraft: apiActivity.is_draft,
    comment: apiActivity.comment || undefined,
    description: apiActivity.description || undefined,
    createdAt: new Date(apiActivity.created_at),
    assetId: apiActivity.asset_id,
    updatedAt: new Date(apiActivity.updated_at),
    accountId: apiActivity.account_id,
    accountName: apiActivity.account_name || '',
    accountCurrency: apiActivity.currency,
    assetSymbol: apiActivity.asset_symbol || '',
    assetName: apiActivity.asset_name,
    assetDataSource: 'API' as any,
  };
};

interface Filters {
  accountId?: string;
  activityType?: string;
  symbol?: string;
}

interface Sort {
  id: string;
  desc: boolean;
}

export const getActivities = async (): Promise<ActivityDetails[]> => {
  try {
    const response = await searchActivities(0, Number.MAX_SAFE_INTEGER, {}, '', {
      id: 'date',
      desc: true,
    });
    return response.data;
  } catch (error) {
    logger.error('Error fetching all activities.');
    throw error;
  }
};

export const searchActivities = async (
  page: number,
  pageSize: number,
  filters: Filters,
  searchKeyword: string,
  sort: Sort,
): Promise<ActivitySearchResponse> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.getActivities({
          page: page + 1, // Convert from 0-based to 1-based
          per_page: pageSize,
          account_id: filters?.accountId,
          activity_type: filters?.activityType,
          search: searchKeyword,
        });
        
        return {
          data: (result.data || []).map(mapApiActivityToActivityDetails),
          meta: {
            totalRowCount: result.pagination?.total || 0,
          },
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error fetching activities.');
    throw error;
  }
};

export const createActivity = async (activity: ActivityCreate): Promise<Activity> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const apiActivity = await adapter.createActivity({
          account_id: activity.accountId,
          asset_id: activity.assetId || '',
          activity_type: activity.activityType,
          activity_date: activity.activityDate.toString(),
          quantity: activity.quantity,
          unit_price: activity.unitPrice,
          currency: activity.currency || 'USD',
          fee: activity.fee || 0,
          amount: activity.amount,
          is_draft: activity.isDraft,
          comment: activity.comment || undefined,
          description: activity.description || undefined,
        });
        
        // Convert API response to frontend Activity type
        return {
          id: apiActivity.id,
          type: apiActivity.activity_type as any,
          date: new Date(apiActivity.activity_date),
          quantity: apiActivity.quantity || 0,
          unitPrice: apiActivity.unit_price || 0,
          currency: apiActivity.currency,
          fee: apiActivity.fee,
          isDraft: apiActivity.is_draft,
          comment: apiActivity.comment || null,
          accountId: apiActivity.account_id,
          createdAt: new Date(apiActivity.created_at),
          symbolProfileId: apiActivity.asset_id,
          updatedAt: new Date(apiActivity.updated_at),
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error creating activity.');
    throw error;
  }
};

export const updateActivity = async (activity: ActivityUpdate): Promise<Activity> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        if (!activity.id) {
          throw new Error('Activity ID is required for update');
        }
        const apiActivity = await adapter.updateActivity(activity.id, {
          account_id: activity.accountId,
          asset_id: activity.assetId || '',
          activity_type: activity.activityType,
          activity_date: activity.activityDate.toString(),
          quantity: activity.quantity,
          unit_price: activity.unitPrice,
          currency: activity.currency || 'USD',
          fee: activity.fee || 0,
          amount: activity.amount,
          is_draft: activity.isDraft,
          comment: activity.comment || undefined,
          description: activity.description || undefined,
        });
        
        // Convert API response to frontend Activity type
        return {
          id: apiActivity.id,
          type: apiActivity.activity_type as any,
          date: new Date(apiActivity.activity_date),
          quantity: apiActivity.quantity || 0,
          unitPrice: apiActivity.unit_price || 0,
          currency: apiActivity.currency,
          fee: apiActivity.fee,
          isDraft: apiActivity.is_draft,
          comment: apiActivity.comment || null,
          accountId: apiActivity.account_id,
          createdAt: new Date(apiActivity.created_at),
          symbolProfileId: apiActivity.asset_id,
          updatedAt: new Date(apiActivity.updated_at),
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error updating activity.');
    throw error;
  }
};

export const saveActivities = async (activities: ActivityUpdate[]): Promise<Activity[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const results = await Promise.all(
          activities.map(async (activity) => {
            if (activity.id) {
              return updateActivity(activity);
            } else {
              return createActivity(activity as ActivityCreate);
            }
          })
        );
        return results;
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error saving activities.');
    throw error;
  }
};

export const deleteActivity = async (activityId: string): Promise<Activity> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        await adapter.deleteActivity(activityId);
        return {} as Activity; // Web API doesn't return the deleted activity
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error deleting activity.');
    throw error;
  }
};