import { redirect } from "next/navigation";
import { DEFAULT_LOCALE } from "@/i18n/config";

export default function RootPage() {
  if (process.env.GITHUB_PAGES === "true") {
    const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(
      /\/$/,
      ""
    );
    const target = `${basePath}/${DEFAULT_LOCALE}/`;

    return (
      <html lang={DEFAULT_LOCALE}>
        <head>
          <meta charSet="utf-8" />
          <meta httpEquiv="refresh" content={`0;url=${target}`} />
          <title>Raynix</title>
        </head>
        <body
          style={{
            backgroundColor: "#08090B",
            color: "#E8EEF8",
            fontFamily: "system-ui, sans-serif",
            display: "flex",
            minHeight: "100vh",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <script
            dangerouslySetInnerHTML={{
              __html: `window.location.replace(${JSON.stringify(target)});`,
            }}
          />
          <a href={target} style={{ color: "#88A8F2", textDecoration: "none" }}>
            Raynix →
          </a>
        </body>
      </html>
    );
  }

  redirect(`/${DEFAULT_LOCALE}`);
}
