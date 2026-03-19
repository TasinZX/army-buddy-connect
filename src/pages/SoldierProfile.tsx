import { useParams, useNavigate } from "react-router-dom";
import { useSoldier } from "@/hooks/useSoldiers";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Phone, Hash, MapPin, Star, Lock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const SoldierProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: soldier, isLoading } = useSoldier(id!);
  const { canViewMobile } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-4">
        <Skeleton className="h-8 w-24 mb-6" />
        <Skeleton className="h-48 w-full rounded-lg" />
      </div>
    );
  }

  if (!soldier) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
        <p className="text-muted-foreground">Soldier not found</p>
        <Button variant="outline" onClick={() => navigate("/")}>Go back</Button>
      </div>
    );
  }

  const fields = [
    { icon: Hash, label: "Soldier Number", value: soldier.soldier_number, mono: true },
    { icon: Star, label: "Rank", value: soldier.rank },
    { icon: MapPin, label: "District", value: soldier.district },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-primary px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="text-primary-foreground hover:bg-primary/80">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-bold text-primary-foreground">Soldier Profile</h1>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-4 pt-6 space-y-4">
        {/* Avatar + Name */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
            {soldier.name.charAt(0).toUpperCase()}
          </div>
          <div className="text-center">
            <h2 className="text-xl font-bold">{soldier.name}</h2>
            <Badge variant="secondary" className="mt-1">{soldier.rank}</Badge>
          </div>
        </div>

        {/* Service Info */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Service Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {fields.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <f.icon className="h-4 w-4 text-accent shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">{f.label}</p>
                  <p className={f.mono ? "font-mono font-medium" : "font-medium"}>{f.value}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Contact Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-accent shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Mobile Number</p>
                {canViewMobile ? (
                  <p className="font-mono font-medium">{soldier.mobile_number}</p>
                ) : (
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Lock className="h-3 w-3" />
                    <span className="text-sm italic">Restricted — Admin/Officer only</span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SoldierProfile;
