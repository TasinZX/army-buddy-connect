import { useState, useMemo } from "react";
import { useSoldiers } from "@/hooks/useSoldiers";
import SoldierCard from "@/components/SoldierCard";
import BottomNav from "@/components/BottomNav";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Shield } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const RANKS = ["All", "General", "Lieutenant General", "Major General", "Brigadier General", "Colonel", "Lieutenant Colonel", "Major", "Captain", "Lieutenant", "Second Lieutenant", "Warrant Officer", "Sergeant Major", "Sergeant", "Corporal", "Lance Corporal", "Private"];

const Index = () => {
  const { data: soldiers, isLoading } = useSoldiers();
  const [query, setQuery] = useState("");
  const [rankFilter, setRankFilter] = useState("All");
  const [districtFilter, setDistrictFilter] = useState("All");

  const districts = useMemo(() => {
    if (!soldiers) return [];
    return ["All", ...Array.from(new Set(soldiers.map((s) => s.district))).sort()];
  }, [soldiers]);

  const filtered = useMemo(() => {
    if (!soldiers) return [];
    return soldiers.filter((s) => {
      const matchesQuery =
        !query ||
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.soldier_number.toLowerCase().includes(query.toLowerCase());
      const matchesRank = rankFilter === "All" || s.rank === rankFilter;
      const matchesDistrict = districtFilter === "All" || s.district === districtFilter;
      return matchesQuery && matchesRank && matchesDistrict;
    });
  }, [soldiers, query, rankFilter, districtFilter]);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-primary px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <Shield className="h-6 w-6 text-primary-foreground" />
          <h1 className="text-lg font-bold text-primary-foreground">Army Directory BD</h1>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-4 pt-4 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or soldier number..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          <Select value={rankFilter} onValueChange={setRankFilter}>
            <SelectTrigger className="flex-1 text-xs h-9">
              <SelectValue placeholder="Rank" />
            </SelectTrigger>
            <SelectContent>
              {RANKS.map((r) => (
                <SelectItem key={r} value={r}>{r}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={districtFilter} onValueChange={setDistrictFilter}>
            <SelectTrigger className="flex-1 text-xs h-9">
              <SelectValue placeholder="District" />
            </SelectTrigger>
            <SelectContent>
              {districts.map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-[72px] w-full rounded-lg" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-muted-foreground text-sm">
            {soldiers?.length === 0 ? "No soldiers in directory yet." : "No results found."}
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">{filtered.length} soldier{filtered.length !== 1 ? "s" : ""}</p>
            {filtered.map((s) => (
              <SoldierCard key={s.id} soldier={s} />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Index;
