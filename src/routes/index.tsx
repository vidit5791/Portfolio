import { createFileRoute } from "@tanstack/react-router";
import { PortfolioView, PortfolioError, activityQuery } from "@/components/portfolio-view";

const canonical = "https://viditsharma.vercel.app/";
const title = "Vidit Sharma | Substrate & Kernel";
const description = "Vidit Sharma is building Substrate, an AI product studio, and Kernel, an AI assistant. Explore his projects and writing.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: `${canonical}profile-portrait.webp` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: canonical,
        mainEntity: {
          "@type": "Person",
          "@id": canonical + "#vidit-sharma",
          name: "Vidit Sharma",
          url: canonical,
          description,
          image: canonical + "profile-portrait.webp",
          sameAs: ["https://github.com/vidit5791"],
        },
      }),
    }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(activityQuery),
  component: Page,
  errorComponent: PortfolioError,
  notFoundComponent: () => <div className="rail px-8 py-12">Page not found.</div>,
});

function Page() { return <PortfolioView page="home" />; }
