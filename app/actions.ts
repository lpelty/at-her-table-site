"use server";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function joinInterestList(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const craving = String(formData.get("craving") ?? "").trim();

  if (!firstName || !email) {
    return { status: "error", message: "Please share your name and email." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "That email doesn't look right." };
  }

  // TODO: persist to your CRM / email provider (Resend, Mailchimp, Notion, etc.)
  // For now, log server-side so the submission is observable in dev.
  console.log("[at-her-table] interest list signup:", {
    firstName,
    email,
    city,
    craving,
    at: new Date().toISOString(),
  });

  return {
    status: "success",
    message: `Thank you, ${firstName}. Your seat is being prepared.`,
  };
}
