import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

interface SoldierCardProps {
  soldier: Tables<"soldiers">;
}

const SoldierCard = ({ soldier }: SoldierCardProps) => {
  const navigate = useNavigate();

  return (
    <Card
      className="cursor-pointer transition-all duration-200 hover:shadow-md active:scale-[0.98]"
      onClick={() => navigate(`/soldier/${soldier.id}`)}
    >
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {soldier.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-semibold truncate">{soldier.name}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-muted-foreground">{soldier.rank}</span>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                {soldier.district}
              </Badge>
            </div>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
      </CardContent>
    </Card>
  );
};

export default SoldierCard;
