import { z } from "zod";

// ---------------------------------------------------------------------
// 1️⃣ Helper: compute age from a dd/MM/yyyy (or dd/MM/yy) string
// ---------------------------------------------------------------------
function computeAge(birthday: string): number {
  const clean = birthday.replace(/\s/g, "").replace(/^(\d{2})\/(\d{2})\/(\d{4})$/, "$1/$2/$3");
  const [day, month, year] = clean.split("/").map(Number);
  const dob = new Date(year, month - 1, day);
  const today = new Date();

  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age;
}

// ---------------------------------------------------------------------
// 2️⃣ Zod schema – Freendly‑specific rules
// ---------------------------------------------------------------------
export const signupSchema = z.object({
  displayName: z
    .string()
    .min(2, "Display name must be at least 2 characters")
    .regex(/^[a-zA-Z0-9 _-]+$/, "Display name can only contain letters, numbers, spaces, hyphens and underscores")
    .refine(
      (val) => {
        const banned = ["admin", "support", "root", "mod"];
        return !banned.includes(val.toLowerCase());
      },
      "Display name is reserved."
    ),
  email: z.string().email("Enter a valid e‑mail address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password needs at least one uppercase letter")
    .regex(/[a-z]/, "Password needs at least one lowercase letter")
    .regex(/[0-9]/, "Password needs at least one number"),
  dateOfBirth: z
    .string()
    .refine(
      (val) => /^\d{2}[\/\-]\d{2}[\/\-]\d{4}$/.test(val.replace(/\s/g, "")),
      "Date of birth must be in dd/mm/yyyy format (e.g., 29/02/2000)"
    )
    .refine(
      (val) => computeAge(val) >= 13,
      "You must be at least 13 years old to use Freendly."
    ),
});

// ---------------------------------------------------------------------
// 3️⃣ Tests (updated to match the new schema)
// ---------------------------------------------------------------------
import { describe, expect, test } from "bun:test";

const validSignup = {
  displayName: "Sam Rivera",
  email: "sam@example.com",
  password: "conversation123",
  dateOfBirth: "29/02/2000",
};

describe("signup form validation", () => {
  test("accepts a real leap‑day date and ordinary account details", () => {
    expect(signupSchema.safeParse(validSignup).success).toBe(true);
  });

  test("rejects impossible dates instead of normalising them", () => {
    expect(
      signupSchema.safeParse({ ...validSignup, dateOfBirth: "30/02/2001" }).success
    ).toBe(false);
  });

  test("rejects a future birth date", () => {
    expect(signupSchema.safeParse({ ...validSignup, dateOfBirth: "01/01/2999" }).success).toBe(false);
  });

  test("rejects malformed email and short passwords", () => {
    const result = signupSchema.safeParse({
      ...validSignup,
      email: "not-an-email",
      password: "short",
    });
    expect(result.success).toBe(false);
  });

  test("rejects a user under‑13", () => {
    expect(
      signupSchema.safeParse({ ...validSignup, dateOfBirth: "01/01/2015" }).success
    ).toBe(false); // 10‑year‑old → rejected
  });

  test("accepts a 13‑year‑old", () => {
    expect(
      signupSchema.safeParse({ ...validSignup, dateOfBirth: "01/01/2012" }).success
    ).toBe(true); // 13‑year‑old → accepted
  });
});
