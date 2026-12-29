import { useRef } from "react";

export const WRAP = "mx-auto w-full max-w-7xl px-5 sm:px-8";
export const H2 = "text-balance text-[clamp(2.2rem,5.6vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.045em]";
export const FOCUS = "focus:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";
export const BUTTON = `inline-flex min-h-13 items-center justify-center rounded-xl px-6 text-center font-bold transition-[background-color,filter] hover:brightness-110 ${FOCUS}`;
export const TEXT_LINK = `py-3 font-bold underline decoration-2 underline-offset-[6px] hover:decoration-4 ${FOCUS}`;

/** Online application system. */
export const APPLY_URL = "https://apply.lbef.org/";

/** Button that leans towards the mouse. Touch and reduced-motion visitors get a normal button. */
export const MagneticButton = ({ className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  const ref = useRef<HTMLButtonElement>(null);
  const set = (value: string) => { if (ref.current) ref.current.style.translate = value; };
  return (
    <button
      type="button"
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const box = e.currentTarget.getBoundingClientRect();
        set(`${(e.clientX - box.left - box.width / 2) * 0.16}px ${(e.clientY - box.top - box.height / 2) * 0.26}px`);
      }}
      onPointerLeave={() => set("0px 0px")}
      className={`[transition:translate_.25s_ease-out,filter_.15s] ${className}`}
      {...props}
    />
  );
};
