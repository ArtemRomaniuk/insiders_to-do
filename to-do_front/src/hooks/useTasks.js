import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import client from "../api/client";

export const useTasks = (status) =>
  useQuery({
    queryKey: ["tasks", status],
    queryFn: async () => {
      const { data } = await client.get("/tasks", {
        params: status ? { status } : {},
      });
      return data;
    },
  });

export const useCreateTask = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (task) => client.post("/tasks", task),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  });
};

export const useUpdateTask = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...task }) => client.put(`/tasks/${id}`, task),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  });
};

export const useDeleteTask = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => client.delete(`/tasks/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  });
};
