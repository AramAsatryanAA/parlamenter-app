import { cn } from "@/lib/utils/cn";

function DataItemWithPrice({ data, className }) {
  const { id, description, price } = data;

  return (
    <div
      className={cn(
        "content-card flex flex-wrap items-center gap-2 px-2 py-3.5 sm:px-4",
        className,
      )}
    >
      <div className="border-text-primary text-text-primary mr-2 flex h-8 w-6 flex-shrink-0 items-center justify-center rounded-md border bg-emphasize-gradient text-[13.5px] font-bold leading-none">
        {id}
      </div>
      <h4 className="flex-1 text-[14px] font-bold leading-none xsm:text-[16px]">
        {description}
      </h4>
      <div className="font-bebas flex w-24 flex-shrink-0 justify-center rounded-md bg-[#4933D9]/25 pb-2 pt-3 text-[21.5px] leading-none backdrop-blur-lg">
        {price}
      </div>
    </div>
  );
}

export default DataItemWithPrice;
