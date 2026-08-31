const formspreeEndpointPattern = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/;

export const contactFormMessages = {
  success:
    'Thanks—your message was sent. I’ll review it and respond using the email address you provided.',
  error:
    'I couldn’t send your message right now. Please try again in a few minutes.',
  rateLimit:
    'I’m receiving several messages right now. Please wait a few minutes and try again.',
} as const;

export function isContactFormEnabled(
  featureEnabled: boolean,
  endpoint?: string,
): endpoint is string {
  return (
    featureEnabled &&
    Boolean(endpoint && formspreeEndpointPattern.test(endpoint))
  );
}
