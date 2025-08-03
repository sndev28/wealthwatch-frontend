// User types
export interface User {
  id: string;
  email: string;
  display_name?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  last_login_at?: string;
}

// Account types
export interface Account {
  id: string;
  user_id: string;
  name: string;
  account_type: string;
  group_name?: string;
  currency: string;
  platform_id?: string;
  is_default: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateAccountRequest {
  name: string;
  account_type?: string;
  group_name?: string;
  currency: string;
  platform_id?: string;
  is_default?: boolean;
  is_active?: boolean;
}

export interface UpdateAccountRequest extends Partial<CreateAccountRequest> {}

// Asset types
export interface Asset {
  id: string;
  isin?: string;
  name?: string;
  asset_type?: string;
  symbol: string;
  symbol_mapping?: string;
  asset_class?: string;
  asset_sub_class?: string;
  notes?: string;
  countries?: string[];
  categories?: string[];
  classes?: string[];
  attributes?: Record<string, any>;
  sectors?: string[];
  currency: string;
  data_source: string;
  url?: string;
  created_at: string;
  updated_at: string;
}

export interface UpdateAssetRequest {
  name?: string;
  asset_type?: string;
  symbol_mapping?: string;
  asset_class?: string;
  asset_sub_class?: string;
  notes?: string;
  countries?: string[];
  categories?: string[];
  classes?: string[];
  attributes?: Record<string, any>;
  sectors?: string[];
  data_source?: string;
  url?: string;
}

// Activity types
export interface Activity {
  id: string;
  account_id: string;
  asset_id: string;
  activity_type: string;
  activity_date: string;
  quantity?: number;
  unit_price?: number;
  currency: string;
  fee: number;
  amount?: number;
  is_draft: boolean;
  comment?: string;
  description?: string;
  created_at: string;
  updated_at: string;
  // Joined fields
  account_name?: string;
  asset_symbol?: string;
  asset_name?: string;
}

export interface CreateActivityRequest {
  account_id: string;
  asset_id: string;
  activity_type: string;
  activity_date: string;
  quantity?: number;
  unit_price?: number;
  currency: string;
  fee?: number;
  amount?: number;
  is_draft?: boolean;
  comment?: string;
  description?: string;
}

export interface UpdateActivityRequest extends Partial<CreateActivityRequest> {}

// Quote types
export interface Quote {
  id: string;
  symbol: string;
  timestamp: string;
  open_price?: number;
  high_price?: number;
  low_price?: number;
  close_price?: number;
  adj_close_price?: number;
  volume?: number;
  currency: string;
  data_source: string;
  created_at: string;
}

export interface CreateQuoteRequest {
  symbol: string;
  timestamp: string;
  open_price?: number;
  high_price?: number;
  low_price?: number;
  close_price?: number;
  adj_close_price?: number;
  volume?: number;
  currency: string;
  data_source: string;
}

// Goal types
export interface Goal {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  target_amount: number;
  is_achieved: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateGoalRequest {
  title: string;
  description?: string;
  target_amount: number;
  is_achieved?: boolean;
}

export interface UpdateGoalRequest extends Partial<CreateGoalRequest> {}

// Portfolio types
export interface HoldingPosition {
  symbol: string;
  quantity: number;
  averagePrice: number;
  marketValue: number;
  costBasis: number;
  unrealizedGain: number;
  unrealizedGainPercent: number;
  currency: string;
}

export interface PortfolioHolding {
  id: string;
  account_id: string;
  symbol: string;
  quantity: number;
  market_value: number;
  cost_basis: number;
  unrealized_gain: number;
  unrealized_gain_percent: number;
  currency: string;
  asset_name?: string;
  asset_type?: string;
  asset_class?: string;
  sectors?: string[];
  countries?: string[];
}

export interface PortfolioSummary {
  total_value: number;
  total_cost: number;
  total_gain: number;
  total_gain_percent: number;
  currency: string;
}

export interface PerformanceData {
  date: string;
  value: number;
  gain: number;
  gain_percent: number;
}

// Settings types
export interface UserSettings {
  user_id: string;
  theme: string;
  font_family: string;
  base_currency: string;
  privacy_mode: boolean;
  date_format: string;
  number_format: string;
  timezone: string;
  created_at: string;
  updated_at: string;
}

export interface UpdateUserSettingsRequest {
  theme?: string;
  font_family?: string;
  base_currency?: string;
  privacy_mode?: boolean;
  date_format?: string;
  number_format?: string;
  timezone?: string;
}

// Search and filter types
export interface SearchParams {
  q?: string;
  limit?: number;
}

export interface ActivityFilters {
  account_id?: string;
  activity_type?: string;
  search?: string;
  start_date?: string;
  end_date?: string;
}

export interface AssetFilters {
  search?: string;
  asset_type?: string;
  data_source?: string;
}

// Import types
export interface ImportMapping {
  [key: string]: string;
}

export interface ImportPreview {
  activities: CreateActivityRequest[];
  errors: string[];
  warnings: string[];
}

export interface ImportResult {
  imported_count: number;
  activities: Activity[];
  errors: string[];
}

export interface PaginationParams {
  page?: number;
  per_page?: number;
}

export interface BackendExchangeRate {
  id: string;
  base_currency: string;
  target_currency: string;
  rate: number;
  last_updated: string;
  source: string;
}