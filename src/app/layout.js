import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Inside Sahil | Cinematic 3D Portfolio",
  description: "Every line of code begins with a thought. Welcome inside the mind of Sahil Gupta — Software Engineer, React Developer, Salesforce Developer.",
  keywords: "Sahil Gupta, Portfolio, React Developer, Salesforce Developer, Software Engineer, 3D Portfolio",
  openGraph: {
    title: "Inside Sahil | Cinematic 3D Portfolio",
    description: "An interactive cinematic experience inside the mind of a developer.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}