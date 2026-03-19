import { useState, useMemo } from "react";
import { useSoldiers } from "@/hooks/useSoldiers";
import SoldierCard from "@/components/SoldierCard";
import BottomNav from "@/components/BottomNav";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const SearchPage = () => {
  const { data: soldiers, isLoading } = useSoldiers();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!soldiers || !query.trim()) return [];
    const q = query.toLowerCase();
    return soldiers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.soldier_number.toLowerCase().includes(q) ||
        s.rank.toLowerCase().includes(q) ||
        s.district.toLowerCase().includes(q)
    );
  }, [soldiers, query]);

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 border-b border-border bg-card px-4 py-3">
        <div className="mx-auto max-w-lg relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search name, rank, district..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
            autoFocus
          />
        </div>
      </header>

      <div className="mx-auto max-w-lg px-4 pt-4 space-y-2">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-[72px] w-full rounded-lg" />)}
          </div>
        ) : !query.trim() ? (
          <p className="py-16 text-center text-sm text-muted-foreground">Type to search the directory...</p>
        ) : results.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">No results for "{query}"</p>
        ) : (
          <>
            <p className="text-xs text-muted-foreground">{results.length} result{results.length !== 1 ? "s" : ""}</p>
            {results.map((s) => <SoldierCard key={s.id} soldier={s} />)}
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default SearchPage;
