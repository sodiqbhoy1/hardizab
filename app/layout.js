
import { Inter, Anton } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

export const metadata = {
  metadataBase: new URL("https://yourgym.com"),

  title: {
    default: "YourGym | Train Stronger. Live Better.",
    template: "%s | YourGym",
  },

  description:
    "YourGym is a fitness community dedicated to helping you build strength, improve your fitness, and become your strongest self.",

  keywords: [
    "gym",
    "fitness",
    "strength training",
    "personal training",
    "workout",
    "fitness center",
  ],

  authors: [
    {
      name: "YourGym",
    },
  ],

  openGraph: {
    title: "YourGym | Train Stronger. Live Better.",
    description:
      "Build strength, improve your fitness, and become your strongest self.",
    url: "https://yourgym.com",
    siteName: "YourGym",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "YourGym",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "YourGym | Train Stronger. Live Better.",
    description:
      "Build strength, improve your fitness, and become your strongest self.",
    images: ["/images/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${anton.variable}`}>
        {children}
      </body>
    </html>
  );
}