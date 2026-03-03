import { ActionGetResponse, ACTIONS_CORS_HEADERS } from "@solana/actions"

export const OPTIONS = GET;

export async function GET(request: Request) {
    const actionMetadata: ActionGetResponse = {
        icon: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg",
        title: "Vote for your favorite star wars movie",
        description: "vote between A new Hope and Empire strikes back",
        label: "Vote",
    }
    return Response.json(actionMetadata, { headers: ACTIONS_CORS_HEADERS})
}