import { useQuery } from "@tanstack/react-query";
import { GET_WORKERS_QUERY_KEY } from "../queryKeys";
import { getWorkers } from "../services/workers.service";

export function useWorkers() {
  return useQuery({
    queryKey: GET_WORKERS_QUERY_KEY,
    queryFn: () => getWorkers(),
  });
}
