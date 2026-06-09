import { useLocation } from "react-router-dom";
import { Search } from "lucide-react";

type SearchBarProps = {
  // optional future props
};

export default function SearchBar({}: SearchBarProps) {
  const location = useLocation();

  const searchConfig: Record<string, string> = {
    "/": "Search overview and analytics...",
    "/permits": "Search permit numbers or status...",
    "/clients": "Search client names or contact info...",
    "/forms": "Search form templates...",
    "/payments": "Search invoices and receipts...",
    "/settings": "Search system settings...",
  };

  const currentPlaceholder =
    searchConfig[location.pathname] ?? "Search...";

  return (
    <div className="relative w-full max-w-md group hidden sm:block">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-indigo-500 transition-colors" />

      <input
        type="text"
        placeholder={currentPlaceholder}
        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-1.5 pl-10 pr-4 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-300 outline-none transition-all"
        onChange={(e) =>
          console.log(
            `Searching in ${location.pathname}:`,
            e.target.value
          )
        }
      />
    </div>
  );
}
