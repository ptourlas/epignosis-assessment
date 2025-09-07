import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getAllUsers } from "../api/client";
import { queryKeys } from "../constants/queryKeys";

export const useUsersQuery = () => {
  const qClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: [queryKeys.ALL_USERS],
    queryFn: getAllUsers,
  });

  const refreshUsers = () => qClient.invalidateQueries();

  return { data, isLoading, refreshUsers };
};
