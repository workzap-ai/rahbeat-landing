export type Step = { id: string; title: string; text: string; alt: string };

export const STEPS: Step[] = [
  { id: "start", title: "Start the day", text: "Location and attendance are checked once.", alt: "Start your day checklist" },
  { id: "home", title: "See the road ahead", text: "The next shop, how far it is and what is done.", alt: "Home screen with the next visit" },
  { id: "visits", title: "Today's visits", text: "Every shop on the route, in order.", alt: "List of visits for today" },
  { id: "shop", title: "Know the shop first", text: "Money open, late bills and the last order, before the hello.", alt: "Shop screen with unpaid bills" },
  { id: "visit", title: "Check in", text: "A timer runs and the next job is marked.", alt: "Visit screen with a timer and jobs" },
  { id: "order", title: "Take the order", text: "Stock is on the screen. Type the quantity.", alt: "New order with a number pad" },
  { id: "sent", title: "Send it to the office", text: "One slide and the order is on its way.", alt: "Order sent confirmation" },
  { id: "payment", title: "Record the payment", text: "Cash, cheque or bank, checked before saving.", alt: "Payment check with the amount" },
  { id: "stock", title: "Products and stock", text: "Photos, prices and quantities in every warehouse.", alt: "Products with photos and stock" },
  { id: "numbers", title: "Your own numbers", text: "Orders taken, money collected and visits, by week.", alt: "My numbers for this week" },
  { id: "end-day", title: "End the day", text: "Visits, orders, payments and time on one page.", alt: "End of day summary" },
  { id: "day-ended", title: "Done for today", text: "Location sharing switches off.", alt: "Day ended confirmation" },
];

export const MOVING = new Set(["home", "numbers", "sent", "day-ended"]);
export type Platform = "and" | "ios";
export const PLATFORM = { and: "Android", ios: "Coming to iPhone" } as const;
