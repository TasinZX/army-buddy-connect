import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useSoldiers, useCreateSoldier, useUpdateSoldier, useDeleteSoldier } from "@/hooks/useSoldiers";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

const RANKS = ["General", "Lieutenant General", "Major General", "Brigadier General", "Colonel", "Lieutenant Colonel", "Major", "Captain", "Lieutenant", "Second Lieutenant", "Warrant Officer", "Sergeant Major", "Sergeant", "Corporal", "Lance Corporal", "Private"];

const emptyForm = { name: "", soldier_number: "", rank: "", mobile_number: "", district: "" };

const AdminPanel = () => {
  const { isAdmin } = useAuth();
  const { data: soldiers, isLoading } = useSoldiers();
  const createSoldier = useCreateSoldier();
  const updateSoldier = useUpdateSoldier();
  const deleteSoldier = useDeleteSoldier();

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (!isAdmin) return <Navigate to="/" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.soldier_number || !form.rank || !form.mobile_number || !form.district) {
      toast.error("All fields are required");
      return;
    }
    try {
      if (editingId) {
        await updateSoldier.mutateAsync({ id: editingId, ...form });
        toast.success("Soldier updated");
      } else {
        await createSoldier.mutateAsync(form);
        toast.success("Soldier added");
      }
      setForm(emptyForm);
      setEditingId(null);
      setDialogOpen(false);
    } catch (err: any) {
      toast.error(err.message || "Operation failed");
    }
  };

  const handleEdit = (soldier: Tables<"soldiers">) => {
    setForm({
      name: soldier.name,
      soldier_number: soldier.soldier_number,
      rank: soldier.rank,
      mobile_number: soldier.mobile_number,
      district: soldier.district,
    });
    setEditingId(soldier.id);
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this soldier?")) return;
    try {
      await deleteSoldier.mutateAsync(id);
      toast.success("Soldier deleted");
    } catch (err: any) {
      toast.error(err.message || "Delete failed");
    }
  };

  const openNew = () => {
    setForm(emptyForm);
    setEditingId(null);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 border-b border-border bg-primary px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary-foreground" />
            <h1 className="text-lg font-bold text-primary-foreground">Admin Panel</h1>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="secondary" onClick={openNew}>
                <Plus className="h-4 w-4 mr-1" /> Add
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Soldier" : "Add Soldier"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <Label className="text-xs">Name</Label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div>
                  <Label className="text-xs">Soldier Number</Label>
                  <Input value={form.soldier_number} onChange={(e) => setForm({ ...form, soldier_number: e.target.value })} required className="font-mono" />
                </div>
                <div>
                  <Label className="text-xs">Rank</Label>
                  <Select value={form.rank} onValueChange={(v) => setForm({ ...form, rank: v })}>
                    <SelectTrigger><SelectValue placeholder="Select rank" /></SelectTrigger>
                    <SelectContent>
                      {RANKS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs">Mobile Number</Label>
                  <Input value={form.mobile_number} onChange={(e) => setForm({ ...form, mobile_number: e.target.value })} required className="font-mono" />
                </div>
                <div>
                  <Label className="text-xs">District</Label>
                  <Input value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} required />
                </div>
                <Button type="submit" className="w-full" disabled={createSoldier.isPending || updateSoldier.isPending}>
                  {editingId ? "Update" : "Add"} Soldier
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-4 pt-4 space-y-2">
        {isLoading ? (
          <p className="text-center text-sm text-muted-foreground py-8">Loading...</p>
        ) : !soldiers?.length ? (
          <p className="text-center text-sm text-muted-foreground py-16">No soldiers yet. Add one!</p>
        ) : (
          soldiers.map((s) => (
            <Card key={s.id}>
              <CardContent className="flex items-center justify-between p-3">
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.rank} · {s.district}</p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(s)}>
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(s.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default AdminPanel;
