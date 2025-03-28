import { cn } from "@/lib/utils/cn";

import { nfcAssociatedData } from "@/lib/data";

import headingFoldIcon from "@/assets/heading-fold.svg";
import DataItemWithPrice from "@/components/ui/DataItemWithPrice";

function NFCAssociatedDataBlock({ className }) {
  const { title, subtitle, items } = nfcAssociatedData;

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
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <DataItemWithPrice key={item.id} data={item} />
        ))}
      </ul>
    </div>
  );
}

export default NFCAssociatedDataBlock;
