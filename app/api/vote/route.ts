import { ActionGetResponse, ActionPostRequest, ACTIONS_CORS_HEADERS, createPostResponse } from "@solana/actions";
import { Connection, PublicKey, Transaction } from "@solana/web3.js";
import { BN, Program } from "@coral-xyz/anchor";

const IDL = require('@/anchor/target/idl/voting.json')
import { Voting } from "@/anchor/target/types/voting";
import { create } from "domain";

// Handle CORS preflight (OPTIONS) requests – required!
export const OPTIONS = async (request: Request) => {
    return new Response(null, {
      status: 204,  // No Content
      headers: ACTIONS_CORS_HEADERS,
    });
  };

export async function GET(request: Request) {
  const actionMetadata: ActionGetResponse = {
    icon: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg",
    title: "Vote for your favorite star wars movie",
    description: "vote between A new Hope and Empire strikes back",
    label: "Vote",
    links: {
      actions: [
        {
          type: "transaction",
          label: "Vote for A new hope",
          href: "/api/vote?candidate=Hope",
        },
        {
          type: "transaction",
          label: "Vote for Empire strikes back",
          href: "/api/vote?candidate=Empire",
        },
      ],
    },
  };
  return Response.json(actionMetadata, { headers: ACTIONS_CORS_HEADERS });
}


export async function POST(request: Request) {
    const url = new URL(request.url);
    const candidate = url.searchParams.get("candidate");

    if (candidate !== "Empire" && candidate !== "Hope") {
        return new Response("Invalid candidate", { status: 400, headers: ACTIONS_CORS_HEADERS });
    }
    

    const connection = new Connection(`https://devnet.helius-rpc.com/?api-key=${process.env.HELIUS_API_KEY}`, "confirmed");
    const program: Program<Voting> = new Program(IDL, {connection});
    const body: ActionPostRequest = await request.json();
    let voter: PublicKey;

    try {
        voter = new PublicKey(body.account);
    } catch(error) {
        return new Response("Invalid account", {status: 400, headers: ACTIONS_CORS_HEADERS});
    }

    const instruction = await program.methods.vote(candidate, new BN(1)).accounts({
        signer: voter,
    })
    .instruction();

    // const blockhash = await connection.getLatestBlockhash();

    const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash("confirmed");

    const transaction = new Transaction({
        feePayer: voter,
        blockhash,
        lastValidBlockHeight,
    }).add(instruction);

    // const transaction = new Transaction({
    //     feePayer: voter,
    // }).add(instruction);
    // transaction.feePayer = voter;

    const response = await createPostResponse({
        fields: {
            type: "transaction",
            transaction: transaction,
            message: "Vote cast! 🎉 (may take a few seconds on devnet)",
        }
    });
    return Response.json(response, { headers: ACTIONS_CORS_HEADERS});
}