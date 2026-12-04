import { apiClient } from "./apiClient";
import { endpoints } from "./endpoints";

export async function fetchEvents() {
  const { data } = await apiClient.get(endpoints.events);
  return data;
}

export async function createBooking(booking) {
  const { data } = await apiClient.post(endpoints.booking, booking);
  return data;
}

export async function subscribeToNewsletter(subscription) {
  const { data } = await apiClient.post(endpoints.newsletter, subscription);
  return data;
}
