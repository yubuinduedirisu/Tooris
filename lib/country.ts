export type CountryCode = "NG" | "GH" | "KE" | "ZA" | "US" | "GB";

export const COUNTRIES = [
  { code: "NG" as CountryCode, name: "Nigeria", currency: "NGN", priority: 1 },
  { code: "GH" as CountryCode, name: "Ghana", currency: "GHS", priority: 2 },
  { code: "KE" as CountryCode, name: "Kenya", currency: "KES", priority: 3 },
  { code: "ZA" as CountryCode, name: "South Africa", currency: "ZAR", priority: 4 },
  { code: "US" as CountryCode, name: "United States", currency: "USD", priority: 5 },
  { code: "GB" as CountryCode, name: "United Kingdom", currency: "GBP", priority: 6 },
];

export const DEFAULT_COUNTRY: CountryCode = "NG";
export function getCountry(code: string) {
  return COUNTRIES.find((c: any) => c.code === code) || COUNTRIES[0];
}
