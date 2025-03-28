import { cn } from "@/lib/utils/cn";

import { nfcApplePayData } from "@/lib/data";

import headingFoldIcon from "@/assets/heading-fold.svg";
import DataItem from "@/components/ui/DataItemWithPrice";

function NFCApplePayDataBlock({ className }) {
  const { title, subtitle, items } = nfcApplePayData;

  return (
    <div className={cn("flex flex-col gap-3.5", className)}>
      {/* Heading */}
      <div className="flex items-start gap-2 max-sm:flex-col sm:items-center">
        <div className="relative flex-shrink-0 -translate-x-5 rounded-br-md rounded-tl-sm rounded-tr-md bg-[#6E57FF] py-2 pl-6 pr-4">
          <h3 className="text-[16px] font-bold leading-none xsm:text-[20px]">
            {title}
          </h3>
          <div className="absolute left-0 top-full h-2 w-2">
            <img src={headingFoldIcon} alt="heading fold icon" />
          </div>
        </div>
        <span className="text-[15px] font-bold max-sm:pl-5 sm:-translate-x-3">
          {subtitle}
        </span>
      </div>

      {/* Items */}
      <ul className="grid grid-cols-1 gap-x-4 gap-y-1 md:grid-cols-2">
        {items.map(({ id, description }) => (
          <div
            key={id}
            className="rounded-[14px] border border-[#4433B1] px-4 py-6 text-[14px] font-bold leading-none backdrop-blur-lg xsm:text-[16px] sm:px-5"
          >
            {description}
          </div>
        ))}
      </ul>
    </div>
  );
}

export default NFCApplePayDataBlock;
