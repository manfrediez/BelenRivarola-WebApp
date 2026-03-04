type GtagFn = (command: string, eventName: string, params?: Record<string, string>) => void;

export function trackEvent(eventName: string, params?: Record<string, string>) {
  if (typeof window !== "undefined" && "gtag" in window) {
    (window.gtag as GtagFn)("event", eventName, params);
  }
}
