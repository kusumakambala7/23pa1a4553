import { getAccessToken } from "./auth";

const API_URL = "http://4.224.186.213/evaluation-service/notifications";

export async function fetchNotifications(page = 1, limit = 10) {
  const token = await getAccessToken(); 

  const response = await fetch(`${API_URL}?page=${page}&limit=${limit}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();
  console.log("Notifications result:", result);

  if (!response.ok) {
    throw new Error(JSON.stringify(result));
  }

  return result;
}