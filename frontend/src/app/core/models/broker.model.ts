export type BrokerStatus = 'CONNECTED' | 'DISCONNECTED' | 'ERROR' | 'SYNCING';

export interface BrokerAccount {
  id: string;
  brokerName: string;
  brokerDisplayName: string;
  clientId: string;
  accountName: string;
  status: BrokerStatus;
  lastSyncedAt: string | null;
  totalTradesSynced: number;
  isDefault: boolean;
}

export interface ConnectBrokerRequest {
  brokerName: string;
  clientId: string;
  accessToken: string;
}
