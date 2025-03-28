import { cn } from "@/lib/utils/cn";

import CatalogSectionHeading from "./CatalogSectionHeading";
import CatalogSectionContent from "./CatalogSectionContent";

function CatalogSection({ className }) {
  return (
    <section className={cn("flex flex-col gap-2.5", className)}>
      <CatalogSectionHeading />
      <CatalogSectionContent />
    </section>
  );
}

export default CatalogSection;
