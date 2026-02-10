/**
 * Blog Data Layer - TinaCMS Integration
 *
 * Provides functions to fetch blog content from TinaCMS (MDX files in content/posts/).
 * Falls back to local data if TinaCMS client is unavailable.
 */

import client from '../../tina/__generated__/client';
import type { Post } from '../../tina/__generated__/types';

export type BlogPost = {
    slug: string;
    title: string;
    category: string;
    date: string;
    image: string;
    imageAlt?: string;
    subtitle: string;
    overview: string;
    obstacles: string[];
    outcomes: string;
    summary: string;
    contentImage?: string;
    // TinaCMS rich-text body (for detail pages)
    body?: unknown;
    // Tags from TinaCMS
    tags?: (string | null)[] | null;
    // Featured flag
    featured?: boolean | null;
    // SEO fields
    seo?: {
        metaTitle?: string | null;
        metaDescription?: string | null;
        ogImage?: string | null;
    } | null;
};

/**
 * Format a date string for display
 */
function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
}

/**
 * Transform a TinaCMS Post into our BlogPost format
 */
function transformTinaPost(post: Post): BlogPost {
    // Extract text from the body for overview/summary (first paragraph approximation)
    const bodyText = post.body?.children
        ?.filter((child: { type: string }) => child.type === 'p')
        ?.map((p: { children?: { text?: string }[] }) =>
            p.children?.map((c: { text?: string }) => c.text || '').join('')
        )
        ?.filter(Boolean) || [];

    // Extract bullet points for obstacles
    const obstacles = post.body?.children
        ?.filter((child: { type: string }) => child.type === 'ul')
        ?.flatMap((ul: { children?: { children?: { children?: { text?: string }[] }[] }[] }) =>
            ul.children?.map((li: { children?: { children?: { text?: string }[] }[] }) =>
                li.children?.map((p: { children?: { text?: string }[] }) =>
                    p.children?.map((c: { text?: string }) => c.text || '').join('')
                ).join('')
            ) || []
        ) || [];


    return {
        slug: post._sys.filename,
        title: post.title,
        category: post.category || 'General',
        date: formatDate(post.date),
        image: post.coverImage || '',
        imageAlt: post.coverImageAlt || '',
        subtitle: post.description,
        overview: bodyText[0] || post.description,
        obstacles: obstacles.length > 0 ? obstacles : [],
        outcomes: bodyText.length > 2 ? bodyText.slice(2).join(' ') : (bodyText[1] || ''),
        summary: bodyText.length > 0 ? bodyText[bodyText.length - 1] : post.description,
        contentImage: post.coverImage || undefined,
        body: post.body,
        tags: post.tags,
        featured: post.featured,
        seo: post.seo,
    };
}

/**
 * Get all blog posts from TinaCMS
 */
export async function getAllBlogPosts(): Promise<BlogPost[]> {
    try {
        const postsResponse = await client.queries.postConnection({
            sort: 'date',
        });
        const edges = postsResponse.data.postConnection.edges || [];
        return edges
            .filter((edge): edge is NonNullable<typeof edge> => edge?.node != null)
            .map((edge) => transformTinaPost(edge.node as Post));
    } catch (error) {
        console.error('Error fetching blog posts from TinaCMS:', error);
        return localBlogPosts;
    }
}

/**
 * Get a blog post by slug from TinaCMS
 */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    try {
        const response = await client.queries.post({
            relativePath: `${slug}.mdx`,
        });
        if (response.data.post) {
            return transformTinaPost(response.data.post as Post);
        }
        return undefined;
    } catch (error) {
        console.error(`Error fetching blog post "${slug}" from TinaCMS:`, error);
        return localBlogPosts.find(post => post.slug === slug);
    }
}

/**
 * Get related posts by category (excluding current post)
 */
export async function getRelatedPosts(currentSlug: string, category: string, limit: number = 3): Promise<BlogPost[]> {
    try {
        const postsResponse = await client.queries.postConnection({
            filter: {
                category: { eq: category },
            },
        });
        const edges = postsResponse.data.postConnection.edges || [];
        return edges
            .filter((edge): edge is NonNullable<typeof edge> =>
                edge?.node != null && edge.node._sys.filename !== currentSlug
            )
            .slice(0, limit)
            .map((edge) => transformTinaPost(edge.node as Post));
    } catch (error) {
        console.error('Error fetching related posts from TinaCMS:', error);
        return localBlogPosts
            .filter(post => post.slug !== currentSlug && post.category === category)
            .slice(0, limit);
    }
}

// ============================================================
// Local fallback data (kept for safety if TinaCMS is unavailable)
// ============================================================

export const localBlogPosts: BlogPost[] = [
    {
        slug: "payroll-hr-with-automated-workforce-management",
        title: "Payroll HR With Automated Workforce Management",
        category: "Automation",
        date: "07 Nov 2025",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
        imageAlt: "Payroll HR",
        subtitle: "Automated workforce management simplifies HR operations, boosts efficiency, and minimizes manual tasks.",
        overview: "Handling a large workforce often brings complexity, as manual processes can create errors, delays, and inefficiencies.",
        obstacles: [
            "Managing schedules and shifts manually consumes significant time.",
            "Tracking attendance and leave requests is cumbersome and error-prone.",
            "Workforce data is often fragmented across different departments.",
            "Limited insights into employee performance and productivity hinder decision-making."
        ],
        outcomes: "Our workforce management solutions drive measurable improvements across all HR operations.",
        summary: "Manual payroll processes can create bottlenecks, inaccuracies, and inefficiencies.",
        contentImage: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&h=900&fit=crop"
    },
    {
        slug: "improve-employee-efficiency-using-hrm-solutions",
        title: "Improve Employee Efficiency Using HRM Solutions",
        category: "Efficiency",
        date: "07 Nov 2025",
        image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop",
        imageAlt: "Employee Efficiency",
        subtitle: "HRM solutions empower teams to work smarter, not harder.",
        overview: "Employee efficiency is the cornerstone of business success.",
        obstacles: [
            "Time-consuming manual data entry reduces focus on strategic work.",
            "Lack of integrated systems creates communication gaps and delays.",
            "Difficulty tracking employee performance and identifying improvement areas.",
            "Inefficient leave and attendance management affects workforce planning."
        ],
        outcomes: "Organizations experience dramatic improvements in employee efficiency.",
        summary: "Our comprehensive HRM platform transforms how organizations manage their human capital.",
        contentImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop"
    },
    {
        slug: "getting-started-with-hireflow",
        title: "Getting Started with HireFlow",
        category: "Hiring Tips",
        date: "07 Nov 2025",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop",
        imageAlt: "Getting Started",
        subtitle: "Learn how HireFlow can transform your recruitment process.",
        overview: "Welcome to HireFlow! In this guide, we'll walk you through everything you need to know.",
        obstacles: [],
        outcomes: "HireFlow streamlines your entire recruitment workflow.",
        summary: "Get started with HireFlow's powerful features and intuitive interface.",
        contentImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop"
    },
];

// Export local data for backwards compatibility
export const blogPosts = localBlogPosts;
