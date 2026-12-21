const phoneInput = process.env.MINIBUSSEN_BOOKING_PHONE?.replace(/\s/g, "") ?? "";
const phoneDigits = /^(?:\+47)?([2-9]\d{7})$/.exec(phoneInput)?.[1];

export const phoneNumber = phoneDigits && /^[49]/.test(phoneDigits)
  ? phoneDigits.replace(/^(\d{3})(\d{2})(\d{3})$/, "$1 $2 $3")
  : phoneDigits?.replace(/(\d{2})(?=\d)/g, "$1 ");
export const phone = phoneDigits ? `+47${phoneDigits}` : undefined;
export const phoneHref = phone ? `tel:${phone}` : undefined;

const formSubmitEndpoint = process.env.MINIBUSSEN_FORMSUBMIT_ENDPOINT?.trim() ?? "";
export const formAction = /^https:\/\/formsubmit\.co\/[a-z\d_-]+\/?$/i.exec(formSubmitEndpoint)?.[0];
