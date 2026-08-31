const formspreeEndpointPattern = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/;

export function isContactFormEnabled(
  featureEnabled: boolean,
  endpoint?: string,
): endpoint is string {
  return (
    featureEnabled &&
    Boolean(endpoint && formspreeEndpointPattern.test(endpoint))
  );
}
