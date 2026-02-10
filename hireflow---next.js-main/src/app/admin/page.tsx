import { redirect } from "next/navigation";

/**
 * Redirect /admin to the static TinaCMS admin panel.
 *
 * TinaCMS generates its admin UI as a static HTML file at public/admin/index.html.
 * This page ensures that navigating to /admin redirects to the correct location.
 */
export default function AdminPage() {
    redirect("/admin/index.html");
}
