import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  currentLanguage: string;
  onLanguageChange: (lang: string) => void;
}

export const LanguageSwitcher = ({ currentLanguage, onLanguageChange }: LanguageSwitcherProps) => {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => onLanguageChange(currentLanguage === "fr" ? "wo" : "fr")}
      className="gap-2"
    >
      <Globe className="w-4 h-4" />
      {currentLanguage === "fr" ? "Wolof" : "Français"}
    </Button>
  );
};