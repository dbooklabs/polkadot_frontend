// src/components/navigation/SignOut.tsx
import signOutIcon from "../../assets/sign-out.png";
import ExportPrivateKey from "./ExportPrivateKey";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useLoader } from "../../context/loader-context";
import { useAuth } from "../../context/AuthContext"; // ✅ so we can disconnect wallet

interface SignOutProps {
  address: string | null;
}

export default function SignOut({ address }: SignOutProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { setLoading } = useLoader();
  const { disconnect } = useAuth(); // ✅ clear wallet/account state

  const handleSignOut = async () => {
    try {
      setLoading(true);

      // 1. Clear any persisted user session/wallet
      disconnect();

      // 2. Clear all react-query cache
      queryClient.clear();

      // 3. Optional: clear storage (session/local) for other app data
      sessionStorage.clear();
      localStorage.removeItem("pdot:autoEnable"); // disable silent wallet restore

      // 4. Navigate back to login page
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Failed to sign out:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="box-border flex items-center justify-between rounded-xl border-1 border-[#E9EAEB] bg-white shadow-[0_12px_16px_-4px_rgba(10,13,18,0.05),0_4px_6px_-2px_rgba(10,13,18,0.03),0_2px_2px_-1px_rgba(10,13,18,0.04)]">
      <div className="container w-full flex-1 items-center">
        <ExportPrivateKey address={address} />
        <button
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 py-2 pl-4 text-[14px] leading-5 font-semibold text-[#414651] transition-all duration-200 hover:bg-[#F9F9F9] hover:text-[#1A1F28] active:bg-[#ECEDF0] active:text-[#252B37]"
        >
          <img src={signOutIcon} alt="Sign out" className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
