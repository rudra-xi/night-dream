import type { Metadata } from "next";
import { Noto_Serif_Display } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components";

const NotoSerif = Noto_Serif_Display({
	variable: "--font-noto",
	subsets: ["latin"],
	weight: ["400", "600"],
});

export const metadata: Metadata = {
	title: "NightDream | Surreal Visual Gallery",
	description:
		"NightDream is an immersive, high-fidelity image gallery exploring the intersection of twilight aesthetics and surreal digital art.",
	icons: {
		icon: [
			{
				url: "/icon.svg",
				type: "image/svg+xml",
			},
			{
				url: "/favicon.ico",
				sizes: "any",
			},
		],
		apple: "/apple-icon.png",
	},
	authors: [{ name: "rudra-xi", url: "https://rudra-geek-nook.vercel.app/" }],
	creator: "rudra-xi",
	keywords: [
		"NightDream gallery",
		"surreal art",
		"digital photography",
		"dark aesthetic gallery",
		"visual storytelling",
		"creative portfolio",
	],
	openGraph: {
		title: "NightDream — A Journey Through Twilight Art",
		description:
			"Experience a curated collection of nocturnal imagery, featuring deep blues, ethereal glows, and cinematic dreamscapes.",
		url: "https://night-dream-peach.vercel.app/",
		type: "website",
		siteName: "NightDream",
		images: [
			{
				url: "https://night-dream-peach.vercel.app/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "NightDream – A surreal landscape under a moonlit sky",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "NightDream | Surreal Visual Gallery",
		description:
			"A curated, scroll-first viewing experience of nocturnal digital art and surreal photography.",
		creator: "rudra-xi",
		images: ["https://night-dream-peach.vercel.app/og-image.jpg"],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${NotoSerif.className} antialiased`}>
				<Navigation />
				<main className={"max-w-screen max-h-screen overflow-hidden"}>
					{children}
				</main>
			</body>
		</html>
	);
}
