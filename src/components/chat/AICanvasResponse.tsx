import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css"; // or your theme
import { AskAssistantResponse } from "@/apis/common/types";
import { useState } from "react";
import ButtonSmall from "../ui/ButtonSmall";
import { ApiPromise, WsProvider } from "@polkadot/api";
import { useAuth } from "@/context/AuthContext";
import { web3FromAddress } from "@polkadot/extension-dapp";

type Props = {
  markdown: string;
  className?: string;
  askAssisstantResponse?: AskAssistantResponse;
};

export default function AICanvasResponse({
  markdown,
  className = "",
  askAssisstantResponse,
}: Props) {
  const [transactionStateMessage, setTransactionStateMessage] = useState("");
  const { account } = useAuth();

  const onApprove = () => {
    console.log(
      askAssisstantResponse?.metadata.build_transfer_transaction_polkadot
    );
    const rpc =
      askAssisstantResponse?.metadata.build_transfer_transaction_polkadot.data
        .rpc;
    const section =
      askAssisstantResponse?.metadata.build_transfer_transaction_polkadot.data
        .section;
    const method =
      askAssisstantResponse?.metadata.build_transfer_transaction_polkadot.data
        .method;
    const args =
      askAssisstantResponse?.metadata.build_transfer_transaction_polkadot.data
        .args;
    const provider = new WsProvider(rpc);
    (async () => {
      try {
        setTransactionStateMessage("Loading...");
        const api = await ApiPromise.create({ provider });

        if (!section || !method || !args || !account) {
          console.error("Missing section, method, or args for transaction.");
          return;
        }
        const tx = (api.tx as any)[section][method](
          ...(Array.isArray(args) ? args : [])
        );
        console.log("Constructed transaction:", tx);
        const injector = await web3FromAddress(account.address);

        const unsub = await tx.signAndSend(
          account.address,
          { signer: injector.signer },
          ({
            status,
            dispatchError,
            txHash,
          }: {
            status: any;
            dispatchError: any;
            txHash: any;
          }) => {
            if (dispatchError) {
              if (dispatchError.isModule) {
                const decoded = api.registry.findMetaError(
                  dispatchError.asModule
                );
                const { section, name, docs } = decoded;
                setTransactionStateMessage(
                  `❌ ${section}.${name} :: ${docs.join(" ")}`
                );
              } else {
                setTransactionStateMessage(`❌ ${dispatchError.toString()}`);
              }
              unsub();
              return;
            }

            if (status.isInBlock) {
              setTransactionStateMessage(
                `📦 Included in block: ${status.asInBlock.toString()}`
              );
            } else if (status.isFinalized) {
              setTransactionStateMessage(
                `✅ Finalized in block: ${status.asFinalized.toString()}\nTx hash: ${txHash.toString()}`
              );
              unsub();
            } else {
              setTransactionStateMessage(`⏳ Current status: ${status.type}`);
            }
          }
        );
      } catch (error) {
        console.error("Error creating transaction:", error);

        // Check if the error is "Rejected by user"
        if (
          error instanceof Error &&
          error.message.includes("Rejected by user")
        ) {
          setTransactionStateMessage(""); // Set empty string for user rejection
        } else {
          setTransactionStateMessage(
            "Oops! Something went wrong. Please try again later."
          );
        }
        console.log("catch", error);
      }
    })();
  };

  return (
    <>
      <div
        className={[
          "prose prose-sm md:prose-base max-w-none leading-8",
          className,
        ].join(" ")}
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={{
            code({ className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || "");
              return match ? (
                <pre>
                  <code className={className} {...props}>
                    {String(children).replace(/\n$/, "")}
                  </code>
                </pre>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>
      {askAssisstantResponse?.metadata?.build_transfer_transaction_polkadot &&
        transactionStateMessage === "" && (
          <ButtonSmall
            children="Approve"
            className="cursor-pointer"
            onClick={() => onApprove()}
          />
        )}
      <span className="text-gray-600 text-sm">{transactionStateMessage}</span>
    </>
  );
}
