export const WHATSAPP_NUMBER = "212662027909";
export const WHATSAPP_DISPLAY = "+212 662-027909";
export const CONTACT_EMAIL = "contact@assmaahachmi.com";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;
export const CONTACT_FORM_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbzaD--MpjxBU6okFQFmtAF-r0nsGS2sx61ckURyGJEXaL-ZTURk5xyirR80p7HV8PA/exec";

const whatsappMessage =
  "Bonjour, je souhaite obtenir des informations sur vos services de coaching.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

export type ContactFormData = {
  nom: string;
  telephone: string;
  email: string;
  message: string;
};

export async function submitContactForm(formData: ContactFormData) {
  try {
    const response = await fetch(CONTACT_FORM_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(formData),
    });

    const result = (await response.json()) as { status?: string; message?: string };

    if (result.status === "success") {
      return { ok: true as const };
    }

    throw new Error(result.message || "Erreur inconnue");
  } catch (err) {
    return {
      ok: false as const,
      error: err instanceof Error ? err.message : "Une erreur est survenue",
    };
  }
}
