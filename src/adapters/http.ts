import { apiClient } from '../api/client.js';
import type {
  Account,
  CreateAccountRequest,
  UpdateAccountRequest,
  Activity,
  CreateActivityRequest,
  UpdateActivityRequest,
  ActivityFilters,
  Asset,
  UpdateAssetRequest,
  AssetFilters,
  Quote,
  CreateQuoteRequest,
  Goal,
  CreateGoalRequest,
  UpdateGoalRequest,
  PortfolioHolding,
  PortfolioSummary,
  PerformanceData,
  UserSettings,
  UpdateUserSettingsRequest,
  ImportResult,
  PaginationParams,
  BackendExchangeRate,
} from '../api/types.js';

export class HttpAdapter {
  // Authentication methods
  async login(email: string, password: string) {
    return apiClient.login({ email, password });
  }

  async register(email: string, password: string, displayName?: string) {
    return apiClient.register({ email, password, display_name: displayName });
  }

  async logout() {
    return apiClient.logout();
  }

  async getCurrentUser() {
    return apiClient.getCurrentUser();
  }

  // Account methods
  async getAccounts(params?: PaginationParams) {
    return apiClient.getWithPagination<Account[]>('/accounts', params);
  }

  async getAccount(id: string) {
    return apiClient.get<Account>(`/accounts/${id}`);
  }

  async createAccount(account: CreateAccountRequest) {
    return apiClient.post<Account>('/accounts', account);
  }

  async updateAccount(id: string, account: UpdateAccountRequest) {
    return apiClient.put<Account>(`/accounts/${id}`, account);
  }

  async deleteAccount(id: string) {
    return apiClient.delete(`/accounts/${id}`);
  }

  async getAccountsSummary() {
    return apiClient.get<Account[]>('/accounts/summary');
  }

  // Activity methods
  async getActivities(params?: PaginationParams & ActivityFilters) {
    return apiClient.getWithPagination<Activity[]>('/activities', params);
  }

  async getActivity(id: string) {
    return apiClient.get<Activity>(`/activities/${id}`);
  }

  async createActivity(activity: CreateActivityRequest) {
    return apiClient.post<Activity>('/activities', activity);
  }

  async updateActivity(id: string, activity: UpdateActivityRequest) {
    return apiClient.put<Activity>(`/activities/${id}`, activity);
  }

  async deleteActivity(id: string) {
    return apiClient.delete(`/activities/${id}`);
  }

  async getActivityTypes() {
    return apiClient.get<string[]>('/activities/types');
  }

  async importActivities(activities: CreateActivityRequest[]) {
    return apiClient.post<ImportResult>('/activities/import', { activities });
  }

  // Asset methods
  async getAssets(params?: PaginationParams & AssetFilters) {
    return apiClient.getWithPagination<Asset[]>('/assets', params);
  }

  async getAsset(id: string) {
    return apiClient.get<Asset>(`/assets/${id}`);
  }

  async updateAsset(id: string, asset: UpdateAssetRequest) {
    return apiClient.put<Asset>(`/assets/${id}`, asset);
  }

  async updateAssetDataSource(id: string, dataSource: string) {
    return apiClient.put<Asset>(`/assets/${id}/data-source`, { data_source: dataSource });
  }

  async searchAssets(query: string, limit?: number) {
    return apiClient.get<Asset[]>('/assets/search', { q: query, limit });
  }

  async getAssetTypes() {
    return apiClient.get<string[]>('/assets/types');
  }

  async getAssetDataSources() {
    return apiClient.get<string[]>('/assets/data-sources');
  }

  async getAssetHistory(id: string, startDate?: string, endDate?: string) {
    return apiClient.get<Quote[]>(`/assets/${id}/history`, {
      start_date: startDate,
      end_date: endDate,
    });
  }

  async getAssetActivities(id: string) {
    return apiClient.get<Activity[]>(`/assets/${id}/activities`);
  }

  // Quote methods
  async getQuotes(symbol: string, startDate?: string, endDate?: string) {
    return apiClient.get<Quote[]>('/quotes', {
      symbol,
      start_date: startDate,
      end_date: endDate,
    });
  }

  async createQuote(quote: CreateQuoteRequest) {
    return apiClient.post<Quote>('/quotes', quote);
  }

  async updateQuote(id: string, quote: Partial<CreateQuoteRequest>) {
    return apiClient.put<Quote>(`/quotes/${id}`, quote);
  }

  async deleteQuote(id: string) {
    return apiClient.delete(`/quotes/${id}`);
  }

  // Goal methods
  async getGoals(params?: PaginationParams) {
    return apiClient.getWithPagination<Goal[]>('/goals', params);
  }

  async getGoal(id: string) {
    return apiClient.get<Goal>(`/goals/${id}`);
  }

  async createGoal(goal: CreateGoalRequest) {
    return apiClient.post<Goal>('/goals', goal);
  }

  async updateGoal(id: string, goal: UpdateGoalRequest) {
    return apiClient.put<Goal>(`/goals/${id}`, goal);
  }

  async deleteGoal(id: string) {
    return apiClient.delete(`/goals/${id}`);
  }

  // Portfolio methods
  async getPortfolioHoldings(accountId?: string) {
    return apiClient.get<PortfolioHolding[]>('/portfolio/holdings', {
      account_id: accountId,
    });
  }

  async getPortfolioSummary(accountId?: string) {
    return apiClient.get<PortfolioSummary>('/portfolio/summary', {
      account_id: accountId,
    });
  }

  async getPortfolioPerformance(accountId?: string, startDate?: string, endDate?: string) {
    return apiClient.get<PerformanceData[]>('/portfolio/performance', {
      account_id: accountId,
      start_date: startDate,
      end_date: endDate,
    });
  }

  async getPortfolioIncome(accountId?: string, startDate?: string, endDate?: string) {
    return apiClient.get<any[]>('/portfolio/income', {
      account_id: accountId,
      start_date: startDate,
      end_date: endDate,
    });
  }

  async recalculatePortfolio(accountId?: string) {
    return apiClient.post('/portfolio/recalculate', { account_id: accountId });
  }

  // Settings methods
  async getSettings() {
    return apiClient.get<UserSettings>('/settings');
  }

  async updateSettings(settings: UpdateUserSettingsRequest) {
    return apiClient.put<UserSettings>('/settings', settings);
  }

  async getExchangeRates() {
    const response = await apiClient.get<{ success: boolean; data: BackendExchangeRate[] }>('/settings/exchange-rates');
    return response.data;
  }

  async updateExchangeRate(fromCurrency: string, toCurrency: string, rate: number) {
    return apiClient.post('/settings/exchange-rates', {
      from_currency: fromCurrency,
      to_currency: toCurrency,
      rate,
    });
  }

  // Market data methods
  async searchMarketData(query: string) {
    return apiClient.get<any[]>('/market-data/search', { q: query });
  }

  async syncMarketData(symbols?: string[]) {
    return apiClient.post('/market-data/sync', { symbols });
  }

  async getMarketDataProviders() {
    return apiClient.get<string[]>('/market-data/providers');
  }

  // File operations (for CSV import/export)
  async uploadCsvFile(file: File) {
    return apiClient.uploadFile('/files/upload', file);
  }

  async exportData(type: 'activities' | 'holdings' | 'performance', format: 'csv' | 'json') {
    const response = await fetch(`${apiClient['client'].defaults.baseURL}/export/${type}?format=${format}`, {
      headers: {
        'Authorization': `Bearer ${apiClient.getToken()}`,
      },
    });

    if (!response.ok) {
      throw new Error('Export failed');
    }

    return response.blob();
  }

  // Utility methods
  async getHealth() {
    return apiClient.get('/health');
  }

  // Platform methods (for compatibility)
  async getPlatforms() {
    return apiClient.get<any[]>('/platforms');
  }

  async createPlatform(platform: { name: string; url: string }) {
    return apiClient.post('/platforms', platform);
  }
}

export const httpAdapter = new HttpAdapter();