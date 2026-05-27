import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Raleway } from "next/font/google";



export const metadata: Metadata = {
  title: 'AI Chat - Your Intelligent Conversational Assistant',
  description: 'Experience the next generation of AI-powered conversations. Our platform offers advanced natural language understanding, real-time responses, and creative assistance for all your needs.',
  keywords: ["AI chat, AI assistant, conversational AI, chatbot, natural language processing, LLM, artificial intelligence, productivity tool"],
  openGraph: {
    "title": "AI Chat - Your Intelligent Conversational Assistant",
    "description": "Experience the next generation of AI-powered conversations. Our platform offers advanced natural language understanding, real-time responses, and creative assistance for all your needs.",
    "url": "https://www.aichat.com",
    "siteName": "AI Chat",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-vector/fitness-mobile-app-infographic-flat-design_52683-15794.jpg",
        "alt": "AI chat interface with glowing accents"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "AI Chat - Your Intelligent Conversational Assistant",
    "description": "Experience the next generation of AI-powered conversations. Our platform offers advanced natural language understanding, real-time responses, and creative assistance for all your needs.",
    "images": [
      "http://img.b2bpic.net/free-vector/fitness-mobile-app-infographic-flat-design_52683-15794.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${raleway.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
