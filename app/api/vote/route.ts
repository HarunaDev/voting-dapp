import { ActionGetResponse, ACTIONS_CORS_HEADERS } from "@solana/actions"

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
                    type: "external-link"
                },
                {
                    label: "Vote for (A new Hope)",
                    href: "/api/vote?candidate=hope",
                    type: "external-link"
                }
            ]
        }
    };
    return Response.json(actionMetaData, { headers: ACTIONS_CORS_HEADERS });
}