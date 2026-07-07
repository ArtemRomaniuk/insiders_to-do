import { useMutation } from "@tanstack/react-query";
import client from "../api/client";
import { useNavigate } from "react-router";

export const useLogin = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async ({ email, password }) => {
      const { data } = await client.post("/auth/login", { email, password });
      return data;
    },
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      navigate("/");
    },
  });
};

export const useRegister = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async ({ email, password }) => {
      const { data } = await client.post("/auth/register", { email, password });
      return data;
    },
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      navigate("/");
    },
  });
};
