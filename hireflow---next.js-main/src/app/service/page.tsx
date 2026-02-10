import { ServicePageClient } from "@/components/ServicePageClient";
import { client } from "../../../tina/__generated__/client";

export const dynamic = 'force-dynamic';

export default async function Service() {
    const result = await client.queries.page({ relativePath: "service.json" });

    return (
        <ServicePageClient
            query={result.query}
            variables={result.variables}
            data={result.data}
        />
    );
}
