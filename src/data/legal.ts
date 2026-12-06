/**
 * The details behind the legal notice and the privacy page.
 *
 * Name, street, postcode/town and email must be filled in before the site is
 * published. While a required field is still in square brackets, the legal
 * notice shows a visible warning that it is incomplete.
 */
export const LEGAL = {
  operator: {
    name: "[Full name]",
    street: "[Street and number]",
    city: "[Postcode and town]",
    email: "[Email address]",
    /** Optional: a second quick way to reach you besides email. */
    phone: "",
  },
  /** Date shown at the bottom of the privacy page. */
  updated: "6 December 2026",
} as const;

const placeholder = /^\[.+\]$/;

/** False while any of the required fields above is still a placeholder. */
export const legalComplete = [
  LEGAL.operator.name,
  LEGAL.operator.street,
  LEGAL.operator.city,
  LEGAL.operator.email,
].every((value) => {
  const trimmed = value.trim();
  return trimmed !== "" && !placeholder.test(trimmed);
});
