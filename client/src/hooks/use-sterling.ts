import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useSterlingHistory() {
  return useQuery({
    queryKey: [api.sterling.history.path],
    queryFn: async () => {
      const res = await fetch(api.sterling.history.path, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch chat history");
      return api.sterling.history.responses[200].parse(await res.json());
    },
  });
}

export function useSterlingChat() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (message: string) => {
      const res = await fetch(api.sterling.chat.path, {
        method: api.sterling.chat.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Sterling couldn't respond");
      return api.sterling.chat.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.sterling.history.path] }),
  });
}
