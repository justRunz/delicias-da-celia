import type Lenis from "lenis";

declare global {
  interface Window {
    smoothScroll?: Lenis;
  }
}
