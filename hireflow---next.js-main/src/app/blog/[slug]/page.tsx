import { notFound } from 'next/navigation';
import { Metadata } from 'next';

import { BlogPostClientPage } from '@/components/BlogPostClientPage';
import { RelatedPosts } from '@/components/RelatedPosts';
import { BlogCTA } from '@/components/BlogCTA';
import { getRelatedPosts, getAllBlogPosts } from '@/data/blog-data';
import client from '../../../../tina/__generated__/client';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;

    try {
        const result = await client.queries.post({ relativePath: `${slug}.mdx` });
        const post = result.data.post;

        return {
            title: post.seo?.metaTitle || `${post.title} | HireFlow Blog`,
            description: post.seo?.metaDescription || post.description,
            openGraph: {
                title: post.seo?.metaTitle || post.title,
                description: post.seo?.metaDescription || post.description,
                images: post.seo?.ogImage ? [post.seo.ogImage] : post.coverImage ? [post.coverImage] : [],
            },
        };
    } catch {
        return { title: 'Post Not Found' };
    }
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    try {
        // Fetch post data + the query string and variables (needed for useTina visual editing)
        const result = await client.queries.post({ relativePath: `${slug}.mdx` });

        // Get related posts for the sidebar
        const relatedPosts = await getRelatedPosts(slug, result.data.post.category || 'General', 3);

        return (
            <main>
                {/* Client component with useTina for visual editing */}
                <BlogPostClientPage
                    query={result.query}
                    variables={result.variables}
                    data={result.data}
                />
                <RelatedPosts posts={relatedPosts} />
                <BlogCTA />
            </main>
        );
    } catch {
        notFound();
    }
}

// Generate static params for all blog posts
export async function generateStaticParams() {
    try {
        const posts = await getAllBlogPosts();
        return posts.map((post) => ({
            slug: post.slug,
        }));
    } catch {
        return [];
    }
}
