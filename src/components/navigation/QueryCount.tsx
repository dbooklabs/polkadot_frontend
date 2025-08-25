import { useQueryContext } from "../../context/query-context";
import { useResetCountdown } from "../../hooks/useResetCountdown";

export default function Query() {
  const { queryCount, limit } = useQueryContext();
  const resetCountdown = useResetCountdown();

  return (
    <div className="my-4 box-border w-auto rounded-xl border-1 border-[#E9EAEB] py-4 pl-4 pr-3 shadow-[0_1px_2px_0px_rgba(10,13,18,0.05)]">
      <div className="flex flex-wrap justify-between gap-y-1">
        <p className="text-[14px] leading-5 font-semibold text-[#181D27] pr-1.5">
          {limit - queryCount}/{limit} Queries left
        </p>
        <p className="font-regular text-[14px] leading-5 text-[#717680]">
          Resets in{" "}
          <span className="inline-block min-w-[72px] font-mono text-[14px] text-[#717680] tracking-tighter">
            {resetCountdown}
          </span>
        </p>
      </div>
      <p className="font-regular mt-2 text-[14px] leading-5 text-[#535862]">
        Not enough? Hit us on{" "}
        <a
          href="https://x.com/nomohq"
          target="_blank"
          rel="noopener noreferrer"
          className="font-regular text-[#3dadb1] transition-all duration-200 hover:font-semibold active:font-semibold"
        >
          @nomoHQ
        </a>{" "}
        for more.
      </p>
    </div>
  );
}
