import { ContactPageClient } from "@/components/ContactPageClient";
import { client } from "../../../tina/__generated__/client";

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
    const result = await client.queries.page({ relativePath: "contact.json" });

    return (
        <ContactPageClient
            query={result.query}
            variables={result.variables}
            data={result.data}
        />
    );
}
