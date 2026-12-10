// Statuses that describe ongoing work are shown in the accent colour.
export const isLive = (status?: string) => !!status && /progress|now|ongoing|active/i.test(status);
