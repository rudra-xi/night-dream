"use client";

/**
 * Navigation (Client Component)
 * 
 * Renders the primary global navigation bar. The links are styled via global CSS
 * to provide a high-z-index overlay that remains accessible throughout the experience.
 */
export default function Navigation() {
	return (
		<nav>
			<ul className={"nav-links"}>
				<li>Home</li>
				<li>Gallery</li>
				<li>Collections</li>
				<li>About</li>
				<li>Contact</li>
			</ul>
		</nav>
	);
}
