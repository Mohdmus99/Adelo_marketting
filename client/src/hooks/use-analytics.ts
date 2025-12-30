import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useAnalyticsSummary() {
  return useQuery({
    queryKey: [api.analytics.summary.path],
    queryFn: async () => {
      const res = await fetch(api.analytics.summary.path);
      if (!res.ok) throw new Error("Failed to fetch analytics");
      return api.analytics.summary.responses[200].parse(await res.json());
    },
  });
}
