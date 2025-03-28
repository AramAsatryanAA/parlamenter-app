import { useRef, useState } from "react";

import { useClickOutside } from "@/lib/hooks/useClickOutside";

import { cn } from "@/lib/utils/cn";
import { languageSelectOptions } from "@/lib/data";

import downRightArrowIcon from "@/assets/arrow_down-right.svg";

function LanguageSelectBlock({ className }) {
  const [selectedLanguage, setSelectedLanguage] = useState(
    languageSelectOptions[0],
  );
  const [showLanguageSelect, setShowLanguageSelect] = useState(false);

  const languageRef = useRef(null);

  // Close the language select options when clicking outside of it
  useClickOutside(languageRef, () => setShowLanguageSelect(false));

  function handleLanguageSelect(language) {
    setSelectedLanguage(language);
    setShowLanguageSelect(false);
  }

  return (
    <div ref={languageRef} className={cn("relative w-max", className)}>
      <div className="flex items-center gap-1.5">
        <span className="text-[#6752EE]">Language:</span>

        <div className="flex items-center gap-0.5">
          <span className="inline-block h-4 w-4">
            <img src={selectedLanguage.icon} alt={selectedLanguage.name} />
          </span>
          <span className="text-[#E3E4FF]">{selectedLanguage.name}</span>
          <button
            className="ml-2 h-4 w-4"
            onClick={() => setShowLanguageSelect((prevState) => !prevState)}
          >
            <img
              src={downRightArrowIcon}
              alt="down right arrow"
              className={cn(
                "transition-all",
                showLanguageSelect && "rotate-90",
              )}
            />
          </button>
        </div>
      </div>

      {/* Language select options */}
      {showLanguageSelect && (
        <div className="absolute right-0 top-full z-50 mt-0.5 w-max rounded-lg bg-[#E3E4FF] px-2.5 py-3">
          {languageSelectOptions.map((option) => (
            <button
              key={option.id}
              className={cn(
                "group gap-0.5 rounded-lg px-3 py-1 transition-all",
                selectedLanguage.id === option.id && "bg-[#D0D2FF]",
              )}
              onClick={() => handleLanguageSelect(option)}
            >
              <img src={option.icon} alt={option.name} />
              <span className="text-[#231969]">{option.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageSelectBlock;
