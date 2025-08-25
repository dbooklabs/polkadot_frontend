// src/hooks/usePolkadotConnect.ts
import { useEffect, useMemo, useState, useCallback } from "react";
import {
  web3Enable,
  web3Accounts,
  web3AccountsSubscribe,
  isWeb3Injected,
} from "@polkadot/extension-dapp";
import type { InjectedAccountWithMeta } from "@polkadot/extension-inject/types"; // ✅ type-only import

const APP_NAME = "Nomo";
const AUTO_ENABLE_KEY = "pdot:autoEnable";

export type PolkadotAccount = {
  address: string;
  meta?: {
    name?: string;
    source?: string;
    genesisHash?: string | null;
  };
};

type State = {
  ready: boolean;               // SDK ready for UI
  isConnecting: boolean;        // connect() in-flight
  error: string | null;         // last user-facing error
  accounts: PolkadotAccount[];  // all discovered accounts
  account: PolkadotAccount | null; // selected/active account
};

const initialState: State = {
  ready: false,
  isConnecting: false,
  error: null,
  accounts: [],
  account: null,
};

// Helper: map injected accounts → our PolkadotAccount (keeps meta.name)
function mapAccounts(accs: InjectedAccountWithMeta[]): PolkadotAccount[] {
  return accs.map((a) => ({
    address: a.address,
    meta: {
      name: a.meta?.name,
      source: a.meta?.source,
      // genesisHash is optional, not always present
      ...(("genesisHash" in (a.meta as any)) ? { genesisHash: (a.meta as any).genesisHash ?? null } : {}),
    },
  }));
}

// Optional: pretty label for UIs
export function getAccountLabel(acc?: PolkadotAccount | null) {
  if (!acc) return "";
  const name = acc.meta?.name;
  if (name && name.trim().length > 0) return name;
  const addr = acc.address;
  return addr.length > 12 ? `${addr.slice(0, 6)}…${addr.slice(-6)}` : addr;
}

/**
 * Polkadot wallet connection hook:
 * - No auto-popup on first page load
 * - Silent restore only after explicit user connect (localStorage flag)
 * - Subscribes to account changes (switch/disconnect in extension)
 * - Exposes account names via meta.name (when available)
 */
export function usePolkadotConnect() {
  const [state, setState] = useState<State>(initialState);

  // ----- helpers -----
  const setError = useCallback((msg: string | null) => {
    setState((s) => ({ ...s, error: msg }));
  }, []);

  const setAccountsAndActive = useCallback((accs: InjectedAccountWithMeta[]) => {
    const mapped = mapAccounts(accs);
    setState((s) => ({
      ...s,
      accounts: mapped,
      account: mapped[0] ?? null,
    }));
  }, []);

  // ----- mount: attempt silent restore if user connected before -----
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const shouldAutoEnable = localStorage.getItem(AUTO_ENABLE_KEY) === "1";

        if (shouldAutoEnable && isWeb3Injected) {
          const exts = await web3Enable(APP_NAME);
          if (!cancelled && exts.length > 0) {
            const accs = await web3Accounts();
            if (!cancelled) setAccountsAndActive(accs);
          }
        }
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? "Failed to initialize wallet");
      } finally {
        if (!cancelled) {
          setState((s) => ({ ...s, ready: true }));
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [setAccountsAndActive, setError]);

  // ----- subscribe to account changes (switch/disconnect in extension) -----
  useEffect(() => {
    if (!isWeb3Injected) {
      // SDK still considered "ready" even if no injector is present
      setState((s) => ({ ...s, ready: true }));
      return;
    }

    let unsub: (() => void) | undefined;

    web3AccountsSubscribe((accs) => {
      if (accs.length === 0) {
        // all accounts removed / wallet locked → clear session + stop silent restore
        localStorage.removeItem(AUTO_ENABLE_KEY);
        setState((s) => ({ ...s, accounts: [], account: null }));
      } else {
        setAccountsAndActive(accs);
      }
    })
      .then((u) => {
        unsub = u;
      })
      .catch(() => {
        // subscription not available in some injectors; ignore
      });

    return () => {
      try {
        unsub && unsub();
      } catch {
        // ignore
      }
    };
  }, [setAccountsAndActive]);

  // ----- public actions -----
  const connect = useCallback(async () => {
    try {
      setState((s) => ({ ...s, isConnecting: true }));
      setError(null);

      if (!isWeb3Injected) {
        throw new Error(
          "Polkadot extension not found. Install Polkadot{.js}/Talisman and open this site in Chrome/Brave/Firefox."
        );
      }

      const exts = await web3Enable(APP_NAME);
      if (exts.length === 0) {
        throw new Error(
          "Access request was denied or not approved. Click the wallet extension icon to approve access, then try again."
        );
      }

      const accs = await web3Accounts();
      if (accs.length === 0) {
        throw new Error("No accounts found in the wallet extension.");
      }

      setAccountsAndActive(accs);
      localStorage.setItem(AUTO_ENABLE_KEY, "1");
    } catch (e: any) {
      setError(e?.message ?? "Failed to connect wallet");
    } finally {
      setState((s) => ({ ...s, isConnecting: false, ready: true }));
    }
  }, [setAccountsAndActive, setError]);

  const disconnect = useCallback(() => {
    // You cannot programmatically "disconnect" the extension; clear app state instead.
    localStorage.removeItem(AUTO_ENABLE_KEY);
    setState((s) => ({
      ...s,
      accounts: [],
      account: null,
      error: null,
    }));
  }, []);

  // optional: allow selecting a specific account (by address)
  const selectAccount = useCallback((address: string) => {
    setState((s) => {
      const found = s.accounts.find((a) => a.address === address) ?? null;
      return { ...s, account: found };
    });
  }, []);

  // ----- derived -----
  const authenticated = useMemo(() => !!state.account, [state.account]);

  return {
    // state
    ready: state.ready,
    isConnecting: state.isConnecting,
    error: state.error,
    accounts: state.accounts,   // includes meta.name when provided by wallet
    account: state.account,     // active account (with meta.name if available)
    authenticated,

    // actions
    connect,
    disconnect,
    selectAccount,
  };
}
