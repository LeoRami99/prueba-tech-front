import { BRAND_NAME } from "@/data/navbar";
import Image from "next/image";

export default function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">

      <Image src="https://placehold.co/32X32.svg" alt={BRAND_NAME.full} width={32} height={32} />
      <span className="flex flex-col text-[15px] font-bold leading-[1.08] tracking-tight text-primary dark:text-foreground">
        <span>{BRAND_NAME.line1}</span>
        <span>{BRAND_NAME.line2}</span>
      </span>
    </span>
  );
}
