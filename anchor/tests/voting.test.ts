import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";
import { Voting } from "../target/types/voting";
import { BankrunProvider, startAnchor } from "anchor-bankrun";
import path from "path";

const votingAddress = new PublicKey(
  "BNvLJmFQuPqqF7ZTSGv1qokTJFgL3yk18khequPNZmUP"
);

const IDL = require("../target/idl/voting.json");

describe("Voting (Bankrun)", () => {
  it("initializes a poll", async () => {
    const workspaceRoot = path.resolve(process.cwd(), "anchor");

    const context = await startAnchor(
      workspaceRoot,
      [{ name: "voting", programId: votingAddress }],
      []
    );

    const provider = new BankrunProvider(context);
    const program = new Program<Voting>(IDL, provider);

    const pollId = new anchor.BN(1);

    const [pollPda] = PublicKey.findProgramAddressSync(
      [pollId.toArrayLike(Buffer, "le", 8)],
      votingAddress
    );

    await program.methods
      .initializePoll(
        "What is your favorite star wars movie?",
        pollId,
        new anchor.BN(0),
        new anchor.BN(182124680)
      )
      .accounts({
        signer: provider.wallet.publicKey,
        poll: pollPda,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    const poll = await program.account.poll.fetch(pollPda);

    // simple assertion
    if (poll.pollId.toNumber() !== 1) {
      throw new Error("Poll ID mismatch");
    }
  });
});
