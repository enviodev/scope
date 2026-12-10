import { indexer } from "envio";

for (const contract of ["EntryPointV0_7_0", "EntryPointV0_8_0"] as const) {
  indexer.onEvent(
    { contract, event: "UserOperationEvent" },
    async ({ event, context }) => {
      const hash = event.params.userOpHash;
      const bundler = event.transaction.from
        ? event.transaction.from.toLowerCase()
        : undefined;

      context.UserOp.set({
        id: `${event.chainId}-${hash}`,
        chainId: event.chainId,
        blockNumber: event.block.number,
        blockTimestamp: event.block.timestamp,
        transactionIndex: event.transaction.transactionIndex,
        transactionHash: event.transaction.hash,
        hash,
        actualGasCost: event.params.actualGasCost,
        actualGasUsed: event.params.actualGasUsed,
        nonce: event.params.nonce,
        bundler,
        paymaster: event.params.paymaster.toLowerCase(),
        sender: event.params.sender.toLowerCase(),
        success: event.params.success,
        entryPoint: event.srcAddress.toLowerCase(),
      });
    },
  );
}
