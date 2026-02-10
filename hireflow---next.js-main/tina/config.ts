import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io (optional for local development)
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },

  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      // ──────────────────────────────────────
      // Blog Posts Collection
      // ──────────────────────────────────────
      {
        name: "post",
        label: "Blog Posts",
        path: "content/posts",
        format: "mdx",
        ui: {
          router: ({ document }) => `/blog/${document._sys.filename}`,
        },
        defaultItem: () => ({
          title: "New Post",
          date: new Date().toISOString(),
          author: "HireFlow Team",
        }),
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "description",
            label: "Description",
            required: true,
            ui: { component: "textarea" },
          },
          {
            type: "image",
            name: "coverImage",
            label: "Cover Image",
          },
          {
            type: "string",
            name: "coverImageAlt",
            label: "Cover Image Alt Text",
          },
          {
            type: "datetime",
            name: "date",
            label: "Published Date",
            required: true,
          },
          {
            type: "string",
            name: "author",
            label: "Author",
            required: true,
          },
          {
            type: "string",
            name: "category",
            label: "Category",
            options: [
              "Recruitment",
              "Hiring Tips",
              "Company Culture",
              "Tech Trends",
              "Career Advice",
              "Efficiency",
              "Payroll",
              "Automation",
            ],
          },
          {
            type: "string",
            name: "tags",
            label: "Tags",
            list: true,
          },
          {
            type: "boolean",
            name: "featured",
            label: "Featured Post",
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
            templates: [
              {
                name: "Callout",
                label: "Callout",
                fields: [
                  {
                    type: "string",
                    name: "type",
                    label: "Type",
                    options: ["info", "warning", "success", "error"],
                  },
                  {
                    type: "rich-text",
                    name: "content",
                    label: "Content",
                  },
                ],
              },
              {
                name: "CodeBlock",
                label: "Code Block",
                fields: [
                  {
                    type: "string",
                    name: "language",
                    label: "Language",
                  },
                  {
                    type: "string",
                    name: "code",
                    label: "Code",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "seo",
            label: "SEO",
            fields: [
              {
                type: "string",
                name: "metaTitle",
                label: "Meta Title",
              },
              {
                type: "string",
                name: "metaDescription",
                label: "Meta Description",
                ui: { component: "textarea" },
              },
              {
                type: "image",
                name: "ogImage",
                label: "OG Image",
              },
            ],
          },
        ],
      },

      // ──────────────────────────────────────
      // Pages Collection (Block-based editing)
      // ──────────────────────────────────────
      {
        name: "page",
        label: "Pages",
        path: "content/pages",
        format: "json",
        ui: {
          router: ({ document }) => {
            if (document._sys.filename === "home") return "/";
            return `/${document._sys.filename}`;
          },
        },
        fields: [
          {
            type: "object",
            name: "blocks",
            label: "Page Sections",
            list: true,
            templates: [
              // ── Hero Block ──
              {
                name: "hero",
                label: "Home Hero",
                fields: [
                  { type: "string", name: "heading", label: "Heading" },
                  { type: "string", name: "headingHighlight", label: "Heading Highlight Text" },
                  { type: "string", name: "headingSuffix", label: "Heading Suffix" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "ctaText", label: "Primary CTA Text" },
                  { type: "string", name: "ctaLink", label: "Primary CTA Link" },
                  { type: "string", name: "secondaryCtaText", label: "Secondary CTA Text" },
                  { type: "string", name: "secondaryCtaLink", label: "Secondary CTA Link" },
                  { type: "image", name: "heroImage", label: "Hero Image" },
                  { type: "string", name: "heroImageAlt", label: "Hero Image Alt Text" },
                  { type: "image", name: "smallImage", label: "Small Dashboard Image" },
                  { type: "string", name: "smallImageAlt", label: "Small Image Alt Text" },
                  { type: "string", name: "statNumber", label: "Stat Number (e.g. 500+)" },
                  { type: "string", name: "statText", label: "Stat Text" },
                ],
              },

              // ── About Hero Block ──
              {
                name: "aboutHero",
                label: "About Hero",
                fields: [
                  { type: "string", name: "badge", label: "Badge" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "image", name: "image", label: "Main Image" },
                  { type: "string", name: "imageAlt", label: "Image Alt Text" },
                  { type: "string", name: "experienceNumber", label: "Experience Number (e.g. 10+)" },
                  { type: "string", name: "experienceText", label: "Experience Text" },
                ],
              },

              // ── About Journey Block ──
              {
                name: "aboutJourney",
                label: "About Journey",
                fields: [
                  { type: "string", name: "badge", label: "Badge" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "image", name: "centerImage", label: "Center Image" },
                  { type: "string", name: "centerImageAlt", label: "Center Image Alt Text" },
                  { type: "string", name: "card1Number", label: "Card 1 Number" },
                  { type: "string", name: "card1Title", label: "Card 1 Title" },
                  { type: "string", name: "card1Description", label: "Card 1 Description", ui: { component: "textarea" } },
                  { type: "string", name: "card2Number", label: "Card 2 Number" },
                  { type: "string", name: "card2Title", label: "Card 2 Title" },
                  { type: "string", name: "card2Description", label: "Card 2 Description", ui: { component: "textarea" } },
                ],
              },

              // ── About Values Block ──
              {
                name: "aboutValues",
                label: "About Values",
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "image", name: "heroImage", label: "Hero Image" },
                  { type: "string", name: "heroImageAlt", label: "Hero Image Alt Text" },
                  {
                    type: "object",
                    name: "items",
                    label: "Values List",
                    list: true,
                    fields: [
                      { type: "string", name: "title", label: "Title" },
                      { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
                    ],
                  },
                ],
              },

              // ── About Team Block ──
              {
                name: "aboutTeam",
                label: "About Team",
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  {
                    type: "object",
                    name: "items",
                    label: "Team Members",
                    list: true,
                    fields: [
                      { type: "string", name: "name", label: "Name" },
                      { type: "string", name: "role", label: "Role" },
                      { type: "image", name: "image", label: "Image" },
                      { type: "string", name: "imageAlt", label: "Image Alt Text" },
                      { type: "boolean", name: "showInsta", label: "Show Instagram" },
                      { type: "boolean", name: "showLinkedin", label: "Show LinkedIn" },
                    ],
                  },
                ],
              },

              // ── Service Hero Block ──
              {
                name: "serviceHero",
                label: "Service Hero",
                fields: [
                  { type: "string", name: "badge", label: "Badge" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "image", name: "image", label: "Image" },
                  { type: "string", name: "imageAlt", label: "Image Alt Text" },
                ],
              },

              // ── Service List Block ──
              {
                name: "serviceList",
                label: "Service List",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "card1Title", label: "Card 1 Title" },
                  { type: "string", name: "card1Description", label: "Card 1 Description", ui: { component: "textarea" } },
                  { type: "string", name: "card2Title", label: "Card 2 Title" },
                  { type: "string", name: "card2Description", label: "Card 2 Description", ui: { component: "textarea" } },
                  { type: "string", name: "card3Title", label: "Card 3 Title" },
                  { type: "string", name: "card3Description", label: "Card 3 Description", ui: { component: "textarea" } },
                  { type: "string", name: "card4Title", label: "Card 4 Title" },
                  { type: "string", name: "card4Description", label: "Card 4 Description", ui: { component: "textarea" } },
                  { type: "string", name: "card5Title", label: "Card 5 Title" },
                  { type: "string", name: "card5Description", label: "Card 5 Description", ui: { component: "textarea" } },
                  { type: "string", name: "card6Title", label: "Card 6 Title" },
                  { type: "string", name: "card6Description", label: "Card 6 Description", ui: { component: "textarea" } },
                ],
              },

              // ── Service Testimonials Block ──
              {
                name: "serviceTestimonials",
                label: "Service Testimonials",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "object",
                    name: "items",
                    label: "Testimonials",
                    list: true,
                    fields: [
                      { type: "string", name: "name", label: "Name" },
                      { type: "string", name: "role", label: "Role" },
                      { type: "image", name: "image", label: "Image" },
                      { type: "string", name: "imageAlt", label: "Image Alt Text" },
                      { type: "string", name: "quote", label: "Quote", ui: { component: "textarea" } },
                    ],
                  },
                ],
              },

              // ── Blog Hero Block ──
              {
                name: "blogHero",
                label: "Blog Hero",
                fields: [
                  { type: "string", name: "badge", label: "Badge" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "featuredBadge", label: "Featured Badge" },
                  { type: "string", name: "featuredTitle", label: "Featured Title" },
                  { type: "string", name: "featuredDescription", label: "Featured Description", ui: { component: "textarea" } },
                  { type: "image", name: "featuredImage", label: "Featured Image" },
                  { type: "string", name: "featuredImageAlt", label: "Featured Image Alt Text" },
                ],
              },

              // ── Logo Strip Block ──
              {
                name: "logoStrip",
                label: "Logo Strip",
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "object",
                    name: "logos",
                    label: "Logos",
                    list: true,
                    fields: [
                      { type: "image", name: "src", label: "Logo Image" },
                      { type: "string", name: "alt", label: "Alt Text" },
                    ]
                  }
                ],
              },

              // ── How We Help Block ──
              {
                name: "howWeHelp",
                label: "How We Help",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "sectionTitle", label: "Section Title" },
                  {
                    type: "object",
                    name: "cards",
                    label: "Cards",
                    list: true,
                    fields: [
                      { type: "image", name: "icon", label: "Icon" },
                      { type: "string", name: "iconAlt", label: "Icon Alt Text" },
                      { type: "string", name: "title", label: "Title" },
                      {
                        type: "string",
                        name: "description",
                        label: "Description",
                        ui: { component: "textarea" },
                      },
                      { type: "string", name: "bgColor", label: "Background Color" },
                    ],
                  },
                ],
              },

              // ── System Overview Block ──
              {
                name: "systemOverview",
                label: "System Overview",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "image", name: "heroImage", label: "Hero Image" },
                  { type: "string", name: "heroImageAlt", label: "Hero Image Alt Text" },
                  { type: "image", name: "graphImage", label: "Graph Image" },
                  { type: "string", name: "graphImageAlt", label: "Graph Image Alt Text" },
                  {
                    type: "object",
                    name: "items",
                    label: "Items",
                    list: true,
                    fields: [
                      { type: "string", name: "title", label: "Title" },
                      {
                        type: "string",
                        name: "description",
                        label: "Description",
                        ui: { component: "textarea" },
                      },
                    ],
                  },
                ],
              },

              // ── Industry Served Block ──
              {
                name: "industryServed",
                label: "Industry Served",
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  {
                    type: "object",
                    name: "items",
                    label: "Industries",
                    list: true,
                    fields: [
                      { type: "image", name: "image", label: "Image" },
                      { type: "string", name: "imageAlt", label: "Image Alt Text" },
                      { type: "image", name: "icon", label: "Icon" },
                      { type: "string", name: "iconAlt", label: "Icon Alt Text" },
                      { type: "string", name: "title", label: "Title" },
                      {
                        type: "string",
                        name: "description",
                        label: "Description",
                        ui: { component: "textarea" },
                      },
                    ],
                  },
                ],
              },

              // ── Core Features Block ──
              {
                name: "coreFeatures",
                label: "Core Features",
                fields: [
                  { type: "string", name: "headerSubtitle", label: "Header Subtitle" },
                  { type: "string", name: "headerTitle", label: "Header Title" },
                  { type: "string", name: "card1Title", label: "Card 1 Title" },
                  { type: "string", name: "card1Desc", label: "Card 1 Description", ui: { component: "textarea" } },
                  { type: "string", name: "card2Title", label: "Card 2 Title" },
                  { type: "string", name: "card2Desc", label: "Card 2 Description", ui: { component: "textarea" } },
                  { type: "image", name: "card2Image", label: "Card 2 Image" },
                  { type: "string", name: "card2ImageAlt", label: "Card 2 Image Alt Text" },
                  { type: "string", name: "card3Title", label: "Card 3 Title" },
                  { type: "string", name: "card3Desc", label: "Card 3 Description", ui: { component: "textarea" } },
                  { type: "string", name: "card4Title", label: "Card 4 Title" },
                  { type: "string", name: "card4Desc", label: "Card 4 Description", ui: { component: "textarea" } },
                ],
              },

              // ── Testimonials Block ──
              {
                name: "testimonials",
                label: "Home Testimonials",
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "object",
                    name: "items",
                    label: "Testimonials",
                    list: true,
                    fields: [
                      { type: "string", name: "name", label: "Name" },
                      { type: "string", name: "role", label: "Role" },
                      { type: "string", name: "company", label: "Company" },
                      {
                        type: "string",
                        name: "content",
                        label: "Testimonial",
                        ui: { component: "textarea" },
                      },
                      { type: "number", name: "rating", label: "Rating (1-5)" },
                    ],
                  },
                ],
              },

              // ── Insights Block ──
              {
                name: "insights",
                label: "Insights",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "object",
                    name: "articles",
                    label: "Articles",
                    list: true,
                    fields: [
                      { type: "image", name: "image", label: "Image" },
                      { type: "string", name: "imageAlt", label: "Image Alt Text" },
                      { type: "string", name: "label", label: "Label" },
                      { type: "string", name: "date", label: "Date" },
                      { type: "string", name: "title", label: "Title" },
                      { type: "string", name: "link", label: "Link" },
                    ],
                  },
                ],
              },

              // ── Solution Hero Block ──
              {
                name: "pricingHero",
                label: "Pricing Hero",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "object",
                    name: "items",
                    label: "Plans",
                    list: true,
                    fields: [
                      { type: "string", name: "name", label: "Name" },
                      { type: "string", name: "description", label: "Description" },
                      { type: "string", name: "price", label: "Price" },
                      { type: "string", name: "period", label: "Period" },
                      { type: "string", name: "buttonText", label: "Button Text" },
                      { type: "string", name: "buttonLink", label: "Button Link" },
                      { type: "boolean", name: "isPopular", label: "Is Popular" },
                      { type: "string", name: "features", label: "Features", list: true },
                      { type: "string", name: "unavailableFeatures", label: "Unavailable Features", list: true },
                    ],
                  },
                ],
              },
              {
                name: "pricingFAQ",
                label: "Pricing FAQ",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "object",
                    name: "items",
                    label: "Questions",
                    list: true,
                    fields: [
                      { type: "string", name: "question", label: "Question" },
                      { type: "string", name: "answer", label: "Answer", ui: { component: "textarea" } },
                    ],
                  },
                ],
              },

              // ── Solution Hero Block ──
              {
                name: "solutionHero",
                label: "Solution Hero",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "image", name: "image", label: "Image" },
                  { type: "string", name: "imageAlt", label: "Image Alt Text" },
                ],
              },

              // ── Solution Grid Block ──
              {
                name: "solutionGrid",
                label: "Solution Grid",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "object",
                    name: "items",
                    label: "Items",
                    list: true,
                    fields: [
                      { type: "string", name: "title", label: "Title" },
                      { type: "string", name: "desc", label: "Description", ui: { component: "textarea" } },
                      { type: "image", name: "image", label: "Image" },
                      { type: "string", name: "imageAlt", label: "Image Alt Text" },
                    ],
                  },
                ],
              },

              // ── Case Study Hero Block ──
              {
                name: "caseStudyHero",
                label: "Case Study Hero",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "image", name: "image", label: "Image" },
                  { type: "string", name: "imageAlt", label: "Image Alt Text" },
                ],
              },

              // ── Case Study List Block ──
              {
                name: "caseStudy",
                label: "Case Study List",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "buttonText", label: "Button Text" },
                  { type: "string", name: "buttonLink", label: "Button Link" },
                  {
                    type: "object",
                    name: "items",
                    label: "Case Studies",
                    list: true,
                    fields: [
                      { type: "image", name: "image", label: "Image" },
                      { type: "string", name: "imageAlt", label: "Image Alt Text" },
                      { type: "string", name: "title", label: "Title" },
                      { type: "string", name: "description", label: "Description", ui: { component: "textarea" } },
                      { type: "string", name: "link", label: "Link" },
                      {
                        type: "object",
                        name: "stats",
                        label: "Stats",
                        list: true,
                        fields: [
                          { type: "string", name: "value", label: "Value" },
                          { type: "string", name: "text", label: "Text" },
                        ],
                      },
                    ],
                  },
                ],
              },

              // ── Contact Hero Block ──
              {
                name: "contactHero",
                label: "Contact Hero",
                fields: [
                  { type: "string", name: "subtitle", label: "Subtitle" },
                  { type: "string", name: "title", label: "Title" },
                ],
              },

              // ── Contact Form Block ──
              {
                name: "contactForm",
                label: "Contact Form",
                fields: [
                  { type: "image", name: "image", label: "Image" },
                  { type: "string", name: "imageAlt", label: "Image Alt Text" },
                ],
              },

              // ── Contact Info Block ──
              {
                name: "contactInfo",
                label: "Contact Info",
                fields: [
                  { type: "string", name: "email", label: "Email" },
                  { type: "string", name: "emailDesc", label: "Email Description" },
                  { type: "string", name: "phone", label: "Phone" },
                  { type: "string", name: "phoneDesc", label: "Phone Description" },
                  { type: "string", name: "address", label: "Address" },
                  { type: "string", name: "addressDesc", label: "Address Description" },
                ],
              },
            ],
          },
        ],
      },

      // ──────────────────────────────────────
      // Global Collection (Header/Footer)
      // ──────────────────────────────────────
      {
        name: "global",
        label: "Global",
        path: "content/global",
        format: "json",
        ui: {
          global: true,
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "object",
            name: "header",
            label: "Header",
            fields: [
              {
                type: "object",
                name: "links",
                label: "Links",
                list: true,
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "url", label: "URL" },
                ],
              },
              { type: "string", name: "ctaText", label: "CTA Text" },
              { type: "string", name: "ctaLink", label: "CTA Link" },
            ],
          },
          {
            type: "object",
            name: "footer",
            label: "Footer",
            fields: [
              { type: "string", name: "ctaTitle", label: "CTA Title" },
              { type: "string", name: "ctaPrimaryButtonText", label: "Primary Button Text" },
              { type: "string", name: "ctaPrimaryButtonLink", label: "Primary Button Link" },
              { type: "string", name: "ctaSecondaryButtonText", label: "Secondary Button Text" },
              { type: "string", name: "ctaSecondaryButtonLink", label: "Secondary Button Link" },
              { type: "string", name: "brandDescription", label: "Brand Description", ui: { component: "textarea" } },
              {
                type: "object",
                name: "exploreLinks",
                label: "Explore Links",
                list: true,
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "url", label: "URL" },
                ],
              },
              {
                type: "object",
                name: "learnLinks",
                label: "Learn Links",
                list: true,
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "url", label: "URL" },
                ],
              },
              {
                type: "object",
                name: "utilityLinks",
                label: "Utility Links",
                list: true,
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "url", label: "URL" },
                ],
              },
              { type: "string", name: "phone", label: "Phone" },
              { type: "string", name: "email", label: "Email" },
              { type: "string", name: "address", label: "Address", ui: { component: "textarea" } },
              { type: "string", name: "copyrightText", label: "Copyright Text" },
            ],
          },
        ],
      },
    ],
  },
});
