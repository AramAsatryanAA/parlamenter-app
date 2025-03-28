import { cn } from "@/lib/utils/cn";

import logoLinesIcon from "@/assets/logo_lines.svg";
import LogoIcon from "@/components/icons/Logo";

function EmphasizeBlock({
  text,
  className,
  contentClassName,
  textClassName,
  logoClassName,
}) {
  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center rounded-3xl border border-white bg-emphasize-gradient",
        className,
      )}
    >
      <span className="absolute left-1/2 top-0 inline-block aspect-[1.43] h-full -translate-x-1/2">
        <img src={logoLinesIcon} alt="logo lines" />
      </span>
      <div
        className={cn(
          "relative flex items-center gap-3 px-3.5",
          contentClassName,
        )}
      >
        <LogoIcon className={cn("text-primary flex-shrink-0", logoClassName)} />
        <h3 className={cn("text-[16.5px] font-bold", textClassName)}>{text}</h3>
        <LogoIcon className={cn("text-primary flex-shrink-0", logoClassName)} />
      </div>
    </div>
  );
}

export default EmphasizeBlock;
