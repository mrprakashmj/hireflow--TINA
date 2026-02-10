"use client";

/**
 * Client-side wrapper for blog post pages that enables TinaCMS visual editing.
 *
 * When the page is accessed through the TinaCMS admin panel's "Visual Editing" mode,
 * useTina provides live preview — edits in the sidebar form immediately reflect on the page.
 */

import { useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { PostQuery } from "../../tina/__generated__/types";
import { BlogDetailHero } from "./BlogDetailHero";
import { BlogContent } from "./BlogContent";

export function BlogPostClientPage(props: {
    query: string;
    variables: { relativePath: string };
    data: PostQuery;
}) {
    // useTina enables live editing — when in the TinaCMS admin context,
    // any changes in the form sidebar will update `data` in real-time
    const { data } = useTina({
        query: props.query,
        variables: props.variables,
        data: props.data,
    });

    const post = data.post;

    // Format date for display
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const day = String(date.getDate()).padStart(2, "0");
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`;
    };

    return (
        <>
            <BlogDetailHero
                title={post.title}
                category={post.category || "General"}
                date={formatDate(post.date)}
                subtitle={post.description}
                image={post.coverImage || ""}
            />

            {/* Rich-text body via TinaMarkdown (with visual editing support) */}
            {post.body ? (
                <section className="py-12 sm:py-16 lg:py-20 bg-white">
                    <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
                        <div className="prose prose-lg max-w-none prose-headings:text-[#021A1F] prose-p:text-[#5B6A6D] prose-a:text-[#218196] prose-strong:text-[#021A1F] prose-li:text-[#5B6A6D]">
                            <TinaMarkdown content={post.body} />
                        </div>
                    </div>
                </section>
            ) : (
                <BlogContent
                    overview={post.description}
                    obstacles={[]}
                    outcomes=""
                    summary={post.description}
                />
            )}
        </>
    );
}
