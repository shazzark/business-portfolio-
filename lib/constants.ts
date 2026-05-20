// WhatsApp Integration Constants
export const WHATSAPP_NUMBER = "08159837987"; // Replace with actual WhatsApp number
export const WHATSAPP_BASE_URL = "https://wa.me";

export const WHATSAPP_MESSAGES = {
  general: "Hi, I&apos;m interested in getting a website for my business",
  restaurant:
    "Hi, I&apos;m interested in a website for my restaurant with online menu and ordering",
  bakery:
    "Hi, I&apos;m interested in a website for my bakery to show my products and take orders",
  salon:
    "Hi, I&apos;m interested in a website for my salon to showcase services and booking",
  shop: "Hi, I&apos;m interested in a website for my shop to increase online visibility",
};

export const getWhatsAppLink = (
  message: string = WHATSAPP_MESSAGES.general,
) => {
  return `${WHATSAPP_BASE_URL}/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

// Contact Info
export const CONTACT_EMAIL = "chidoziennam@hotmail.com";
export const CONTACT_PHONE = "+2348159837987";
