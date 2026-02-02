import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * useInfiniteScroll
 *
 * Creates a seamless looping horizontal animation for a container using GSAP.
 * It assumes the content inside the container is duplicated to create the illusion of infinity.
 *
 * @param reverse - Whether the animation should scroll from right-to-left or left-to-right.
 * @param duration - Speed of the forward animation in seconds.
 * @param revDuration - Speed of the reverse animation in seconds.
 * @returns A ref to be attached to the scrolling container.
 */
export function useInfiniteScroll(
	reverse: boolean = false,
	duration: number = 50,
	revDuration: number = 25,
) {
	const containerRef = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			if (!containerRef.current) return;

			/**
			 * We animate xPercent to -50% (or from -50% to 0) because the content
			 * is doubled. Resetting at the halfway point creates the seamless loop.
			 */
			gsap.fromTo(
				containerRef.current,
				{ xPercent: reverse ? -50 : 0 },
				{
					xPercent: reverse ? 0 : -50,
					ease: "none",
					duration: reverse ? revDuration : duration,
					repeat: -1,
				},
			);
		},
		{ scope: containerRef }, // Scope limits selector lookups to this specific container
	);

	return containerRef;
}
