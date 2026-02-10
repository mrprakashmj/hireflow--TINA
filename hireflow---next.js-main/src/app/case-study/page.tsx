import { CaseStudyPageClient } from "@/components/CaseStudyPageClient";
import { client } from "../../../tina/__generated__/client";
import { BlogCTA } from '@/components/BlogCTA';

export const dynamic = 'force-dynamic';

export default async function CaseStudyPage() {
    const result = await client.queries.page({ relativePath: "case-study.json" });

    return (
        <main>
            <CaseStudyPageClient
                query={result.query}
                variables={result.variables}
                data={result.data}
            />
            <BlogCTA />
        </main>
    );
}
