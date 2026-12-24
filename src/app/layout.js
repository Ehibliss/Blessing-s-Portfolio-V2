import { Inter, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["italic"],
});

export const metadata = {
  metadataBase: new URL("https://www.blessingehiocheme.com"),

  title: {
    default: "Blessing Ehi Ocheme | Full-Stack Web Developer",
    template: "%s | Blessing Ehi Ocheme",
  },

  description:
    "Blessing Ehi Ocheme is a Lagos-based web developer specialising in frontend development and building modern, responsive web applications.",

  applicationName: "Blessing Ehi Ocheme Portfolio",

  keywords: [
    "Blessing Ehi Ocheme",
    "Web Developer in Nigeria",
    "Full-Stack Web Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "Node.js Developer",
    "Web Development Portfolio",
  ],

  authors: [{ name: "Blessing Ehi Ocheme" }],

  creator: "Blessing Ehi Ocheme",

  openGraph: {
    title: "Blessing Ehi Ocheme | Full-Stack Web Developer",
    description:
      "Explore the portfolio, projects and technical skills of Blessing Ehi Ocheme, a web developer based in Lagos, Nigeria.",
    url: "https://www.blessingehiocheme.com",
    siteName: "Blessing Ehi Ocheme Portfolio",
    locale: "en_NG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Blessing Ehi Ocheme | Full-Stack Web Developer",
    description: "Explore my web development projects, skills and portfolio.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.blessingehiocheme.com/#person",
  name: "Blessing Ehi Ocheme",
  url: "https://www.blessingehiocheme.com",
  jobTitle: "Full-Stack Web Developer",
  description:
    "Blessing Ehi Ocheme is a Lagos-based web developer specialising in frontend development and building modern web applications.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  knowsAbout: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "Frontend Development",
    "Full-Stack Development",
  ],
  sameAs: ["https://github.com/Ehibliss"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />

        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
