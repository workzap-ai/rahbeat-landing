// Invented sample data only: no real company, person or place.
export type Module = "photo" | "order" | "payment";
export type Trade = {
  id: string; label: string; person: string; places: string; report: string;
  stops: [name: string, area: string, order: number, due: number][];
  modules: Record<Module, boolean>;
};

export const TRADES: Trade[] = [
  { id: "distribution", label: "Distribution", person: "Salesperson", places: "shops", report: "Visit report",
    stops: [["Station Kiosk", "Old Bazaar", 6200, 8000], ["Metro Mart", "Old Bazaar", 12400, 0], ["Hilltop Super", "North Town", 39900, 20000], ["City Pharmacy", "Market Road", 9100, 15000]],
    modules: { photo: true, order: true, payment: true } },
  { id: "care", label: "Home care", person: "Nurse", places: "patients", report: "Care note",
    stops: [["Patient 101", "Canal Street", 0, 0], ["Patient 164", "North Town", 0, 0], ["Patient 207", "Market Road", 0, 0], ["Patient 233", "Lake Side", 0, 0]],
    modules: { photo: true, order: false, payment: false } },
  { id: "service", label: "Field service", person: "Technician", places: "sites", report: "Job report",
    stops: [["Lakeview Tower", "Lake Side", 0, 4500], ["Canal Bakery", "Canal Street", 0, 0], ["Northgate School", "North Town", 0, 7200], ["Corner Clinic", "Market Road", 0, 3000]],
    modules: { photo: true, order: false, payment: true } },
];

export const MODULES: [Module, string][] = [["photo", "Photos"], ["order", "Orders"], ["payment", "Payments"]];
export const rs = (n: number) => `Rs ${n.toLocaleString("en-US")}`;
