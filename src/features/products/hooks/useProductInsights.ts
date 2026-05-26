import { useQuery } from "@tanstack/react-query";
import { fetchProductInsights } from "../service";

export function useProductInsights() {
  return useQuery({ queryKey: ["products"], queryFn: fetchProductInsights, enabled: false });
}
