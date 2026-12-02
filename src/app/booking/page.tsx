import BookingClient from "@/components/BookingClient";
import { getSiteDataAction, getBlockedDatesAction } from "@/app/actions/public";

export const dynamic = "force-dynamic";

export default async function BookingPage() {
  const [initialData, aptBlocked, r1Blocked, r2Blocked] = await Promise.all([
    getSiteDataAction(),
    getBlockedDatesAction("two-bedroom-full-apartment"),
    getBlockedDatesAction("superior-king-room-1"),
    getBlockedDatesAction("superior-king-room-2"),
  ]);

  return (
    <BookingClient
      initialData={initialData}
      initialBlockedByRoom={{
        "two-bedroom-full-apartment": aptBlocked,
        "superior-king-room-1": r1Blocked,
        "superior-king-room-2": r2Blocked,
      }}
    />
  );
}
