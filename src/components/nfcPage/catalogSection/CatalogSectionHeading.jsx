import SectionContentBg from "@/components/ui/SectionContentBg";
import EmphasizeBlock from "@/components/ui/EmphasizeBlock";

function CatalogSectionHeading() {
  return (
    <div className="lg:px-4 2xl:px-0">
      <div className="relative h-full p-2.5 lg:px-4">
        {/* Background */}
        <SectionContentBg
          className="rounded-none lg:rounded-[20px]"
          imgClassName="object-left-top"
        />

        {/* Title */}
        <div className="content-card relative flex flex-col items-center justify-center gap-1.5 p-1.5 sm:flex-row sm:py-6">
          <h3 className="text-[27px] font-bold leading-none">Catalog</h3>
          <EmphasizeBlock
            text="NFC"
            className="mx-2"
            textClassName="text-[16px] xsm:text-[20px] "
            logoClassName="w-3 h-5"
          />
        </div>
      </div>
    </div>
  );
}

export default CatalogSectionHeading;
