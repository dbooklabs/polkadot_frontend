/** Response payload for the “checkDailyQueryLimit” endpoint */
export interface QueryCountData {
  queryCount: number;
  limit: number;
  hasReachedLimit: boolean;
  isOverride: boolean;
}

/** One entry in the `metadata` array for each token/asset */
export interface AssetMetadata {
  token_address: string;
  name: string;
  symbol: string;
  logo: string;
  thumbnail: string;
  decimals: number;
  balance: string; // raw on‐chain balance
  possible_spam: boolean;
  verified_contract: boolean;
  usd_price: number; // current USD price per token
  usd_price_24hr_percent_change: number;
  usd_price_24hr_usd_change: number;
  usd_value_24hr_usd_change: number;
  usd_value: number; // total USD value of this holding
  portfolio_percentage: number; // % of your portfolio
  balance_formatted: string; // e.g. "0.1234"
  native_token: boolean; // e.g. ETH vs. ERC-20
  total_supply: string | null;
  total_supply_formatted: string | null;
  percentage_relative_to_total_supply: string | null;
}

/** The `data` object returned by GET /getUserAssetDetails */
export interface UserAssetDetails {
  numTokens: number; // how many distinct tokens you hold
  usdValue: number; // total USD value across all
  metadata: AssetMetadata[]; // detailed breakdown
}

export interface AskAssistantResponse {
  error: string;
  response: string;
  metadata: {
    build_transfer_transaction_polkadot: {
      status: "success" | "failed" | string; // can refine if you know all statuses
      data: {
        rpc: string;
        section: string;
        method: string;
        args: [string, string]; // tuple with exactly 2 values
      };
    };
  };
  queryType: number;
}
