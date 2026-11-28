import { useEffect, useLayoutEffect } from "react";

/**
 * useLayoutEffect a böngészőben, useEffect az SSR alatt.
 * Így a GSAP inicializálás még az első festés előtt megtörténhet.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
