import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDebounce, useThrottle } from "ahooks";
import { useAppStore } from "../../../store/appStore";
import { fetchDashboard } from "../service";
import { useDashboardStore } from "../store";
import type { DashboardPayload } from "../types";

interface DashboardViewModel {
  data: DashboardPayload | undefined;
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
  updatedLabel: string;
  refetch: () => void;
}

export function useDashboardData(): DashboardViewModel {
  const filter = useDashboardStore((state) => state.filter);
  const refreshMode = useAppStore((state) => state.refreshMode);
  const debouncedFilter = useDebounce(filter, { wait: 350 });

  const query = useQuery({
    queryKey: ["dashboard", debouncedFilter],
    queryFn: () => fetchDashboard(debouncedFilter),
    refetchInterval: refreshMode === "live" ? 5000 : false,
    placeholderData: (previousData) => previousData,
  });

  const throttledData = useThrottle(query.data, { wait: 800 });

  const updatedLabel = useMemo(() => {
    if (!throttledData?.updatedAt) {
      return "µÈ´ýÍ¬²½";
    }
    return new Intl.DateTimeFormat("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date(throttledData.updatedAt));
  }, [throttledData?.updatedAt]);

  return {
    data: throttledData,
    isLoading: query.isLoading,
    isError: query.isError,
    isEmpty: Boolean(throttledData && throttledData.hotProducts.length === 0),
    updatedLabel,
    refetch: () => void query.refetch(),
  };
}
