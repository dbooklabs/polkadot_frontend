import polkadotLogo from "../../assets/polkadotLogo.png";
import CopyTextButton from "../ui/CopyTextButton";
import { getAccountLabel } from "@/hooks/usePolkadotConnect";
import { useAuth } from "@/context/AuthContext";

export default function ExportPrivateKey({
  address,
}: {
  address: string | null;
}) {
  const { account } = useAuth();

  return (
    <div className="box-border flex flex-col gap-2 rounded-t-xl rounded-b-2xl border-b-1 border-[#E9EAEB] bg-white p-2">
      <div className="flex gap-2 rounded-md bg-[#F9F9F9] px-1.5 py-1.5">
        <img src={polkadotLogo} className="h-10 w-10" />
        <div className="min-w-0 flex-1 break-words">
          {" "}
          {/* Added container with flex-1 and min-w-0 */}
          <p className="text-[14px] leading-5 font-semibold text-[#181D27]">
            {getAccountLabel(account)}
          </p>
          <CopyTextButton text={address || ""} truncate={true} />
        </div>
      </div>
    </div>
  );
}
