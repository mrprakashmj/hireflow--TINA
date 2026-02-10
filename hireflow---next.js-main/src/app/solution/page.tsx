import { SolutionPageClient } from "@/components/SolutionPageClient";
import { client } from "../../../tina/__generated__/client";

export const dynamic = 'force-dynamic';

export default async function SolutionPage() {
    const result = await client.queries.page({ relativePath: "solution.json" });

    return (
        <SolutionPageClient
            query={result.query}
            variables={result.variables}
            data={result.data}
        />
    );
}
