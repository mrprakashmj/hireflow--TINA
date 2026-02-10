import { PricingPageClient } from "@/components/PricingPageClient";
import { client } from "../../../tina/__generated__/client";

export const dynamic = 'force-dynamic';

export default async function PricingPage() {
    const result = await client.queries.page({ relativePath: "pricing.json" });

    return (
        <PricingPageClient
            query={result.query}
            variables={result.variables}
            data={result.data}
        />
    );
}
