import type { ReleaseOption } from "../types";

const releaseYearOptions: ReleaseOption[] = Array.from(
  { length: 131 },
  (_, index) => ({
    value: `${2026 - index}-01-01`,
    label: `${2026 - index}`,
  }),
);
export const releaseFromOptions = [
  { value: "0", label: "From" },
  ...releaseYearOptions,
];
export const releaseToOptions = [
  { value: "0", label: "To" },
  ...releaseYearOptions,
];
