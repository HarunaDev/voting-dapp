import {
  ActionGetResponse,
  ActionPostRequest,
  ACTIONS_CORS_HEADERS,
  createPostResponse,
} from "@solana/actions";
import { PublicKey, Connection, Transaction } from "@solana/web3.js";
import { Voting } from "@/anchor/target/types/voting";
import { Program, BN } from "@coral-xyz/anchor";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const IDL = require("../../../anchor/target/idl/voting.json");
export const OPTIONS = GET;
export async function GET(request: Request) {
  const actionMetaData: ActionGetResponse = {
    icon: "https://static.wikia.nocookie.net/starwars/images/c/cc/Star-wars-logo-new-tall.jpg/revision/latest/scale-to-width-down/1200?cb=20190313021755",
    title: "Vote for your favorite star wars movie",
    description: "Vote between (Empire Strikes Back) & (A New Hope)",
    label: "Vote",
    links: {
      actions: [
        {
          label: "Vote for (Empire strikes back)",
          href: "/api/vote?candidate=empire",
          type: "external-link",
        },
        {
          label: "Vote for (A new Hope)",
          href: "/api/vote?candidate=hope",
          type: "external-link",
        },
      ],
    },
  };
  return Response.json(actionMetaData, { headers: ACTIONS_CORS_HEADERS });
}

export async function POST(request: Request) {
  // handle input
  const url = new URL(request.url);
  const candidate = url.searchParams.get("candidate");

  if (candidate != "empire" && candidate != "hope") {
    return new Response("Invalid candidate", {
      status: 400,
      headers: ACTIONS_CORS_HEADERS,
    });
  }

  // create transaction
  const connection = new Connection("http://127.0.0.1:8899", "confirmed");
  const program: Program<Voting> = new Program(IDL, { connection });

  const body: ActionPostRequest = await request.json();
  let voter;

  try {
    voter = new PublicKey(body.account);
  } catch (error) {
    return new Response("Invalid account", {
      status: 400,
      headers: ACTIONS_CORS_HEADERS,
    });
  }

  //   instruction
  const instruction = await program.methods
  .vote(candidate, new BN(1))
  .accounts({
    signer: voter,
  })
  .instruction();

  // block hash   
  const blockhash = await connection.getLatestBlockhash();

  const transaction = new Transaction({
    feePayer: voter,
    blockhash: blockhash.blockhash,
    lastValidBlockHeight: blockhash.lastValidBlockHeight
  }).add(instruction);

  const response = await createPostResponse({
    fields: {
        transaction: transaction,
        type: "transaction"
    }
  });

  return Response.json(response, { headers: ACTIONS_CORS_HEADERS });
}
