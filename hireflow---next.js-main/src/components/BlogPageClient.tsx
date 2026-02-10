"use client";

import { useTina } from "tinacms/dist/react";
import type { PageQuery } from "../../tina/__generated__/types";
import { BlogHero } from "./BlogHero";
import { BlogGrid } from "./BlogGrid";

export function BlogPageClient(props: {
    query: string;
    variables: { relativePath: string };
    data: PageQuery;
    posts: any[]; // Assuming posts structure from existing BlogGrid
}) {
    const { data } = useTina({
        query: props.query,
        variables: props.variables,
        data: props.data,
    });

    const blocks = data.page.blocks || [];

    return (
        <main>
            {blocks.map((block, i) => {
                if (!block) return null;

                switch (block.__typename) {
                    case "PageBlocksBlogHero":
                        return <BlogHero key={i} {...mapBlogHero(block)} />;
                    default:
                        return null;
                }
            })}
            {/* If no blocks are defined in CMS (fallback), or purely to display the grid which isn't a block yet */}
            <BlogGrid articles={props.posts} />
        </main>
    );
}

// Mappers

function mapBlogHero(block: any) {
    return {
        badge: block.badge || undefined,
        title: block.title || undefined,
        featuredBadge: block.featuredBadge || undefined,
        featuredTitle: block.featuredTitle || undefined,
        featuredDescription: block.featuredDescription || undefined,
        featuredImage: block.featuredImage || undefined,
        featuredImageAlt: block.featuredImageAlt || undefined,
    };
}
