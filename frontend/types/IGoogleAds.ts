/**
 * Google Ads Frontend Types
 */

export interface IGoogleAdsAccount {
    customerId: string;
    descriptiveName: string;
    currencyCode: string;
    timeZone: string;
    isManager?: boolean;
    clientAccounts?: IGoogleAdsClientAccount[];
}

export interface IGoogleAdsClientAccount {
    customerId: string;
    descriptiveName: string;
}

export interface IGoogleAdsReportTypeDefinition {
    id: string;
    name: string;
    description: string;
    dimensions: string[];
    metrics: string[];
}

export interface IGoogleAdsSyncConfig {
    name: string;
    customerId: string;
    managerCustomerId?: string;  // When selecting a client under a manager
    accessToken: string;
    refreshToken: string;
    reportTypes: string[];
    startDate: string;
    endDate: string;
    sync_frequency?: 'hourly' | 'daily' | 'weekly' | 'manual';
    project_id?: number;         // Project the data source belongs to
}
