import { cn } from "@/lib/utils/cn";

import EmphasizeBlock from "./EmphasizeBlock";

function TitleWithLogoBlock({ className }) {
  return (
    <div
      className={cn(
        "flex items-start max-xsm:flex-col max-xsm:items-center xsm:gap-1.5",
        className,
      )}
    >
      <h1 className="font-bebas text-[38px] uppercase leading-none">
        Parlamenter
      </h1>
      <EmphasizeBlock
        text="Enroll service"
        className="xsm:mt-0.5"
        logoClassName="w-[11px] h-[18px]"
      />
    </div>
  );
}

export default TitleWithLogoBlock;
