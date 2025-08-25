import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isWeb3Injected } from "@polkadot/extension-dapp";
import lightningBG from "../assets/lightningBG.png";
import Wallpaper from "../components/ui/Wallpaper";
import logo from "../assets/logonomo.png";

export default function LoginPage() {
  const navigate = useNavigate();
  const { ready, authenticated, isConnecting, error, connect } = useAuth();

  // Redirect when already connected
  useEffect(() => {
    if (ready && authenticated) {
      navigate("/", { replace: true });
    }
  }, [ready, authenticated, navigate]);

  if (!ready) return null;

  const showMissingExtension = !authenticated && !isWeb3Injected;

  return (
    <Wallpaper
      pattern={lightningBG}
      size="60px"
      bgColor="#ffffff"
      overlayClassName="bg-white/70 flex min-h-screen items-center justify-center"
    >
      <div className="mx-4 box-border flex flex-col items-center justify-center gap-6 rounded-lg border border-[#00000010] bg-white px-6 pt-24 pb-16 shadow-sm">
        <div className="flex flex-col items-center gap-2">
          <img src={logo} height={187} width={355} alt="Nomo" />
          <p className="text-center text-[14px] leading-5 font-semibold text-[#717680]">
            Web3 isn’t hard — we just never said nomo! <br />
            Until now.
          </p>
        </div>

        {error && (
          <p className="w-full rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        {showMissingExtension ? (
          <>
            <a
              href="https://polkadot.js.org/extension/"
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-md bg-black py-3 text-sm font-semibold text-white text-center"
            >
              Install Polkadot{`.js`} Extension
            </a>
            <p className="text-xs text-[#717680]">
              Use Chrome/Brave/Firefox on desktop. Safari and in-app browsers
              don’t support injected wallets.
            </p>
          </>
        ) : (
          <button
            onClick={connect}
            disabled={isConnecting}
            className="w-full rounded-md bg-black py-3 text-sm font-semibold text-white transition hover:bg-[#222] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isConnecting ? "Waiting for approval…" : "Connect Polkadot Wallet"}
          </button>
        )}
      </div>
    </Wallpaper>
  );
}
