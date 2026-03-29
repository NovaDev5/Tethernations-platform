export interface UserProfile {
  name: string;
  username: string;
  country: string;
  usdtbalance: number;
  tetheredcurrency: string;
  totalsent: number;
  totalreceived: number;
  pendingwithdrawals: number;
}

export interface TransferRequest {
  sendersemail: string;
  recipientusername: string;
  amount: string;
  transferreferrence: string;
}

export interface TransferResponse {
  recipientusername: string;
  amount: number;
  totalsent: number;
  totalreceive: number;
  pendingwithdrawals: number;
}

export interface DepositRequest {
  depsoitamount: number;
  depositemail: string;
  deposittype: string;
  depositnote: string;
}

export interface DepositResponse {
  depositamount: number;
  depositstatus: string;
}

export interface WithdrawalRequest {
  withdrawalamount: number;
  withdrawaltype: string;
  withdrawalnote: string;
  withdrawalwalletaddress?: string;
}

export interface WithdrawalResponse {
  withdrawalamount: number;
  pendingtransactions: number;
}

export interface ProfileUpdateRequest {
  fillname: string;
  username: string;
  country: string;
}

export interface ProfileUpdateResponse {
  username: string;
  profileupdatestatus: boolean;
}
