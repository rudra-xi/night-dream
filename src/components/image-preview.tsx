"use client";
import Image, { type StaticImageData } from "next/image";

/**
 * ImagePreviewProps
 * @property image - The static image asset to be rendered as the full-screen backdrop.
 * @property title - The large centered text representing the name of the work.
 */
interface ImagePreviewProps {
	image: StaticImageData;
	title: string;
}

/**
 * ImagePreview (Client Component)
 *
 * Provides a fixed, full-screen background view of the selected artwork.
 * Uses a low-opacity overlay to ensure the foreground UI remains legible.
 */
export default function ImagePreview({ image, title }: ImagePreviewProps) {
	return (
		<section
			className={
				"fixed inset-0 z-10 flex items-center justify-center w-full h-full"
			}
		>
			<Image
				src={image}
				alt={title}
				className="object-cover opacity-80"
				fill
			/>
			<span className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-8xl font-bold pointer-events-none text-foreground text-center">
				{title}
			</span>
		</section>
	);
}
