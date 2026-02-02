import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP Core & Plugin Registration
 * 
 * Centralizing GSAP configuration ensures that plugins are registered exactly once
 * across the application, preventing initialization issues in Next.js's hydration cycle.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
