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
                    <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
                        <div className="text-black overflow-hidden font-sans">
                            <TinaMarkdown
                                content={post.body}
                                components={{
                                    h1: (props: any) => (
                                        <h1 className="text-6xl font-bold mb-10 mt-14 text-black leading-tight" {...props} />
                                    ),
                                    h2: (props: any) => (
                                        <h2 className="text-5xl font-bold mb-8 mt-12 text-black leading-tight" {...props} />
                                    ),
                                    h3: (props: any) => (
                                        <h3 className="text-4xl font-bold mb-6 mt-10 text-black leading-tight" {...props} />
                                    ),
                                    p: (props: any) => (
                                        <p className="text-xl leading-relaxed mb-8 text-black" {...props} />
                                    ),
                                    ul: (props: any) => (
                                        <ul className="list-disc ml-8 mb-8 space-y-4 text-black" {...props} />
                                    ),
                                    ol: (props: any) => (
                                        <ol className="list-decimal ml-8 mb-8 space-y-4 text-black" {...props} />
                                    ),
                                    li: (props: any) => (
                                        <li className="text-xl text-black pl-2" {...props} />
                                    ),
                                    bold: (props: any) => (
                                        <strong className="font-extrabold text-black" {...props} />
                                    ),
                                    italic: (props: any) => (
                                        <em className="italic text-black" {...props} />
                                    ),
                                    a: (props: any) => (
                                        <a className="text-[#218196] font-semibold underline hover:text-[#0A4D56] transition-colors" {...props} />
                                    ),
                                }}
                            />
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
