import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";

export const useSoldiers = () => {
  return useQuery({
    queryKey: ["soldiers"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("soldiers")
        .select("*")
        .order("name");
      if (error) throw error;
      return data as Tables<"soldiers">[];
    },
  });
};

export const useSoldier = (id: string) => {
  return useQuery({
    queryKey: ["soldiers", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("soldiers")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as Tables<"soldiers">;
    },
    enabled: !!id,
  });
};

export const useCreateSoldier = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (soldier: TablesInsert<"soldiers">) => {
      const { data, error } = await supabase.from("soldiers").insert(soldier).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["soldiers"] }),
  });
};

export const useUpdateSoldier = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: TablesUpdate<"soldiers"> & { id: string }) => {
      const { data, error } = await supabase.from("soldiers").update(updates).eq("id", id).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["soldiers"] }),
  });
};

export const useDeleteSoldier = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("soldiers").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["soldiers"] }),
  });
};
