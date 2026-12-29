/** Sends a campaign event to Google Tag Manager. */
export const track = (event: string, details: Record<string, string>) => {
  const w = window as unknown as { dataLayer?: object[] };
  w.dataLayer?.push({ event, ...details });
};
