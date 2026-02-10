import { apiFetch } from "@/Services/api/client";

export const getAllStudents = async () => {
  const token = localStorage.getItem("Token");

  const response = await apiFetch("/getAllStudents", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  const result = await response.json();

  // API structure: { success: true, data: [] }
  return result.data;
};
