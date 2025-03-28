import { cn } from "@/lib/utils/cn";

import sectionContentBgImage from "@/assets/bg_section-content.svg";

function SectionContentBg({ className, imgClassName }) {
  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden rounded-[20px] bg-[#3420B7]",
        className,
      )}
    >
      <img
        src={sectionContentBgImage}
        alt="section content bg"
        className={cn("max-md:object-left-top", imgClassName)}
      />
    </div>
  );
}

export default SectionContentBg;
