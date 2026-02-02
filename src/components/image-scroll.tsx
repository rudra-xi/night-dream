"use client";

import Image from "next/image";
import { type NightDreamData, ROW_PATTERNS } from "@/constants";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";

/**
 * ImageScrollProps
 * @property activeId - The ID of the currently active item used for visual highlighting.
 * @property onSelect - Handler called when a specific image is clicked.
 */
interface ImageScrollProps {
	activeId: number;
	onSelect: (data: NightDreamData) => void;
}

/**
 * ImageScroll (Client Component)
 *
 * Manages multiple rows of horizontally scrolling images. It leverages
 * pre-defined patterns to create a dense, looping visual grid.
 */
export default function ImageScroll({ activeId, onSelect }: ImageScrollProps) {
	return (
		<section className="fixed inset-0 z-30 flex flex-col justify-center gap-12 overflow-hidden py-10">
			{ROW_PATTERNS.map((row) => (
				<ScrollingRow
					key={row.id}
					data={row.content}
					reverse={row.reverse}
					onSelect={onSelect}
					activeId={activeId}
				/>
			))}
		</section>
	);
}

/**
 * ScrollingRow (Internal Component)
 *
 * Implements the infinite scroll logic by duplicating the data set.
 * Each row uses a custom hook to manage its independent scroll position.
 */
function ScrollingRow({
	data,
	reverse,
	onSelect,
	activeId,
}: {
	data: readonly (NightDreamData | null)[];
	reverse?: boolean;
	onSelect: (data: NightDreamData) => void;
	activeId: number;
}) {
	const rowRef = useInfiniteScroll(reverse, 150);

	// Duplicate items to ensure a seamless visual loop during infinite scroll
	const sets = [
		{ prefix: "original", items: data },
		{ prefix: "duplicate", items: data },
	];

	return (
		<div className="flex whitespace-nowrap" ref={rowRef}>
			{sets.map((set) => (
				<div key={set.prefix} className="flex">
					{set.items.map((item, idx) => {
						const uniqueKey = item
							? `${set.prefix}-${item.id}`
							: `${set.prefix}-empty-${idx}`;

						return (
							<div
								key={uniqueKey}
								className="inline-block shrink-0 px-3 w-40 h-50"
							>
								{item ? (
									<button
										type="button"
										onClick={() => onSelect(item)}
										className="group relative size-full cursor-pointer pointer-events-auto"
									>
										<div
											className={`size-full relative overflow-hidden border-b transition-colors duration-700 ${
												activeId === item.id
													? "border-foreground"
													: "border-transparent"
											}`}
										>
											<Image
												src={item.image}
												alt={item.title}
												fill
												className="object-cover transition-transform duration-500 group-hover:scale-110"
												sizes="160px"
											/>
										</div>
									</button>
								) : (
									<div className="size-full" />
								)}
							</div>
						);
					})}
				</div>
			))}
		</div>
	);
}
