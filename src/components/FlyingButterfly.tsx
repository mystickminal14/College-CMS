import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import morpho from "../assets/butterfiles.webp";

/**
 * The blue morpho from the "Evolve with LBEF" film: it flies in from the left, across the page
 * heading, and settles at the end of the title, where it keeps gently opening and closing its wings.
 * Styles and motion live in index.css (.bfh-*). Never shown on the home page.
 */

/** the Evolve butterfly: the blue morpho from the "Evolve with LBEF" film (assets/butterfiles.webp) */
export function MorphoButterfly({ size = 44, className = "", flap = false }: { size?: number; className?: string; flap?: boolean }) {
  return (
    <img
      src={morpho}
      alt=""
      aria-hidden
      width={size}
      height={size}
      draggable={false}
      className={`select-none ${flap ? "bfh-flap" : ""} ${className}`}
    />
  );
}

/** the butterfly itself: flies in from the left of the screen and lands on the top-right of its parent */
export function FlyingButterfly({ className = "" }: { className?: string }) {
  const { pathname } = useLocation();
  if (pathname === "/") return null;
  return (
    <span
      key={pathname /* fly in again on every page */}
      aria-hidden
      className={`bfh-flight pointer-events-none absolute right-0 -top-14 z-20 sm:-right-12 sm:-top-9 md:-right-16 md:-top-12 ${className}`}
    >
      <span className="bfh-perch block drop-shadow-[0_6px_8px_rgba(18,105,211,0.3)]">
        <MorphoButterfly size={80} flap className="h-auto w-14 sm:w-16 md:w-20" />
      </span>
    </span>
  );
}

/** Wrap a page title's text: the butterfly flies across and settles at the end of it. */
export function ButterflyTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <FlyingButterfly />
    </span>
  );
}

export default FlyingButterfly;
