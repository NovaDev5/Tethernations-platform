import jwt from "jsonwebtoken";

export interface NationalCoin {
  code: string; // Original currency code (CAD, RUB, etc.)
  tetherCode: string; // Tether code (CANT, RUST, etc.)
  tetherName: string; // Full tether name
  country: string;
  countryCode: string; // ISO 2-letter
  symbol: string; // Currency symbol
  region: string;
}

export interface AuthenticatedRequest extends Request {
  cookies: {
    [key: string]: string;
  };
  user?: string | jwt.JwtPayload;
}

export interface Errors {
  errortype: string;
  errormessage: string;
}

export interface UserTransactions {
  transactiontype: string;
  transactionrecipient: string;
  transactionamount: number;
  transactiondate: string;
}

export interface UserProfile {
  email: string;
  username: string;
  accountbalance: number;
  totalsent: number;
  totalreceived: number;
  pendingtransactions: number;
  recenttransactions :UserTransactions[]
}
