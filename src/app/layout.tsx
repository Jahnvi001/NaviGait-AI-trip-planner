import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { ConvexClientProvider } from "@/src/components/ConvexClientProvider";
import { ThemeProvider } from "@/src/components/ThemeProvider";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Trip Planner | Smart Travel Itinerary Generator",
  description:
    "Plan your perfect trip with AI-powered itineraries, local events, budget comparison, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" data-theme="dark">
        <head>
          <link
            href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap"
            rel="stylesheet"
          />
        </head>
        <body>
          <ThemeProvider>
            <ConvexClientProvider>
              <Toaster
                position="bottom-right"
                toastOptions={{
                  style: {
                    background: "var(--bg-secondary)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "12px",
                  },
                }}
              />
              {children}
            </ConvexClientProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}