import { ActionGetResponse, ACTIONS_CORS_HEADERS } from "@solana/actions";

export const OPTIONS = GET;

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
          href: "/api/vote?candidate=hope",
        },
        {
          type: "transaction",
          label: "Vote for Empire strikes back",
          href: "/api/vote?candidate=empire",
        },
      ],
    },
  };
  return Response.json(actionMetadata, { headers: ACTIONS_CORS_HEADERS });
}
