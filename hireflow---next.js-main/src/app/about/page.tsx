import { AboutPageClient } from "@/components/AboutPageClient";
import { client } from "../../../tina/__generated__/client";

export const dynamic = 'force-dynamic';

export default async function About() {
    const result = await client.queries.page({ relativePath: "about.json" });

    return (
        <AboutPageClient
            query={result.query}
            variables={result.variables}
            data={result.data}
        />
    );
}
