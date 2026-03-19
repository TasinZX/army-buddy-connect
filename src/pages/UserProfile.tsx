import { useAuth } from "@/contexts/AuthContext";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LogOut, Mail, ShieldCheck } from "lucide-react";

const UserProfile = () => {
  const { user, role, signOut } = useAuth();

  const roleBadgeColor = role === "admin" ? "bg-accent text-accent-foreground" : role === "officer" ? "bg-secondary text-secondary-foreground" : "";

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 border-b border-border bg-primary px-4 py-3">
        <div className="mx-auto max-w-lg">
          <h1 className="text-lg font-bold text-primary-foreground">My Profile</h1>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-4 pt-6 space-y-4">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
            {user?.email?.charAt(0).toUpperCase()}
          </div>
          <Badge className={roleBadgeColor}>{role ?? "user"}</Badge>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium text-sm">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted-foreground">Role</p>
                <p className="font-medium text-sm capitalize">{role ?? "user"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button variant="outline" className="w-full text-destructive border-destructive/30 hover:bg-destructive/10" onClick={signOut}>
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>

      <BottomNav />
    </div>
  );
};

export default UserProfile;
