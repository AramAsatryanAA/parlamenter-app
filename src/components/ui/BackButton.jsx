import { useNavigate } from "react-router-dom";

import { cn } from "@/lib/utils/cn";

function BackButton({ className }) {
  const navigate = useNavigate();

  return (
    <button
      className={cn(
        "content-card hover:text-text-primary px-6 py-2.5 text-[33px] font-bold leading-none text-[#5E52B6] transition-all",
        className,
      )}
      onClick={() => navigate(-1)}
    >
      back
    </button>
  );
}

export default BackButton;
