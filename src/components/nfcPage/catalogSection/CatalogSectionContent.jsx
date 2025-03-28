import { cn } from "@/lib/utils/cn";

import NFCAssociatedDataBlock from "./catalogSectionContentBlocks/NFCAssociatedDataBlock";
import NFCApplePayDataBlock from "./catalogSectionContentBlocks/NFCApplePayDataBlock";
import NFCPrivateBankDataBlock from "./catalogSectionContentBlocks/NFCPrivateBankDataBlock";

function CatalogSectionContent({ className }) {
  return (
    <div className={cn("section-padding", className)}>
      <div className="relative pb-2 pr-1 pt-4">
        {/* Bg cover */}
        <div className="absolute right-0 top-0 h-full w-[calc(100%-8px)] rounded-[14px] bg-[#4933D9]/25 backdrop-blur-lg" />
        {/* Content */}
        <div className="custom-scrollbar relative flex flex-col gap-5 overflow-y-auto pl-5 pr-2">
          <NFCAssociatedDataBlock />
          <NFCApplePayDataBlock />
          <NFCPrivateBankDataBlock />
        </div>
      </div>
    </div>
  );
}

export default CatalogSectionContent;
