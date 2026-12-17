export const ADDRESS = 'Av. Dr. Cyro de Mello Camarinha, 437, Centro, Santa Cruz do Rio Pardo – SP, CEP 18900-073';
export const PHONE = '(14) 3373-2804';
export const MAPS = 'https://www.google.com/maps/?cid=10587424908340891743';
export type TravelMode = 'driving' | 'walking' | 'transit' | 'bicycling';
export function isCafeOpen(date: Date): boolean {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
  const part = (type: string) => parts.find(p => p.type === type)?.value ?? '';
  const day = part('weekday');
  const minutes = Number(part('hour')) * 60 + Number(part('minute'));
  if (day === 'Sun') return false;
  return day === 'Sat' ? minutes >= 480 && minutes < 1050 : minutes >= 450 && minutes < 1110;
}
export function directionsUrl(origin: string, mode: TravelMode): string {
  const params = new URLSearchParams({ api: '1', destination: '-22.9022918,-49.6266909', travelmode: mode });
  if (origin.trim()) params.set('origin', origin.trim());
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
