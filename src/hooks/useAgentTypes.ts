import { useQuery } from "@tanstack/react-query";
import { getagenttypes } from "../api/baseapi";

export const useAgentTypes = () => {
    return useQuery({
        queryKey: ["agenttypes"],
        queryFn: getagenttypes,
        staleTime: 1000 * 60 * 2,
    });
};
