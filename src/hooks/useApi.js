import { useMutation, useQuery } from "@tanstack/react-query";
import {
  createBooking,
  fetchEvents,
  subscribeToNewsletter,
} from "@/services/api";

export const apiQueryKeys = {
  events: ["events"],
};

export function useEventsQuery(options = {}) {
  return useQuery({
    ...options,
    queryKey: apiQueryKeys.events,
    queryFn: fetchEvents,
  });
}

export function useCreateBookingMutation(options = {}) {
  return useMutation({
    ...options,
    mutationFn: createBooking,
  });
}

export function useSubscribeToNewsletterMutation(options = {}) {
  return useMutation({
    ...options,
    mutationFn: subscribeToNewsletter,
  });
}
