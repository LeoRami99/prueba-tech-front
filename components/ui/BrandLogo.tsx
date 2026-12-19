import { BRAND_NAME } from "@/data/navbar";

export default function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        width={32}
        height={32}
        fill="none"
        className="h-8 w-8 shrink-0"
      >
        <rect width="32" height="32" rx="9" fill="#1B4F8A" />
        <path
          d="M21.2 11.4A6.8 6.8 0 1 0 22.8 16h-6.3"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22.8" cy="10.2" r="2.4" fill="#0EA5E9" />
      </svg>
      <span className="flex flex-col text-[15px] font-bold leading-[1.08] tracking-tight text-primary dark:text-foreground">
        <span>{BRAND_NAME.line1}</span>
        <span>{BRAND_NAME.line2}</span>
      </span>
    </span>
  );
}
