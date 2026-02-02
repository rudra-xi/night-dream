"use client";

import { useState } from "react";
import { ImagePreview, ImageScroll } from "@/components";
import { NIGHT_DREAM_DATA } from "@/constants";

/**
 * Home Page (Client Component)
 * 
 * Orchestrates the gallery state, synchronizing the scrolling selection 
 * with the background preview to create an immersive browsing experience.
 */
export default function Home() {
	const [activeData, setActiveData] = useState(NIGHT_DREAM_DATA[0]);
	return (
		<div>
			<ImageScroll onSelect={setActiveData} activeId={activeData.id} />
			<ImagePreview image={activeData.image} title={activeData.title} />
		</div>
	);
}
