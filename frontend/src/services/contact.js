import { apiRequest } from "./api";

export function submitContact(data) {
  return apiRequest("/contact", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
