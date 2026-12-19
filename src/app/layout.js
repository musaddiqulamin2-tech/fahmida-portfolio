
import "./globals.css";

export const metadata = {
  title: "Fahmida | B.Sc Nursing Professional",
  description:
    "Explore Fahmida's professional nursing portfolio, educational background, healthcare skills, clinical training and experience.",
  keywords: [
    "Fahmida",
    "B.Sc Nursing",
    "Nursing Professional",
    "Healthcare Portfolio",
    "Nursing Skills",
    "Clinical Training",
  ],
  authors: [{ name: "Fahmida" }],
  robots: {
    openGraph: {
      title: "Fahmida | B.Sc Nursing Professional",
      description:
        "Explore Fahmida's nursing portfolio, education, skills and clinical training.",
      siteName: "Fahmida Nursing Portfolio",
      images: [
        {
          url: "/fahmida.jpg",
          width: 1200,
          height: 630,
          alt: "Fahmida Nursing Portfolio",
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Fahmida | B.Sc Nursing Professional",
      description: "Explore Fahmida's professional nursing portfolio.",
      images: ["/fahmida.jpg"],
    },
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
