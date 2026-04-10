import { apiRequest } from "./api";

export function getNotices() {
  return apiRequest("/notices");
}
