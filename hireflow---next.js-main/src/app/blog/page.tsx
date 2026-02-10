import { BlogPageClient } from "@/components/BlogPageClient";
import { client } from "../../../tina/__generated__/client";
import { getAllBlogPosts } from "@/data/blog-data";

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
    const result = await client.queries.page({ relativePath: "blog.json" });
    const posts = getAllBlogPosts(); // Assuming this is synchronous or async, checking usage in original file it was await

    return (
        <BlogPageClient
            query={result.query}
            variables={result.variables}
            data={result.data}
            posts={await posts}
        />
    );
}
