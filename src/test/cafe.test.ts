import { describe, expect, it } from 'vitest';
import { isCafeOpen, directionsUrl } from '../lib/cafe';
describe('Horários no fuso de Brasília', () => {
 it('abre segunda a sexta às 07:30 e fecha às 18:30', () => {
  expect(isCafeOpen(new Date('2026-12-17T10:29:00Z'))).toBe(false);
  expect(isCafeOpen(new Date('2026-12-17T10:30:00Z'))).toBe(true);
  expect(isCafeOpen(new Date('2026-12-17T21:29:00Z'))).toBe(true);
  expect(isCafeOpen(new Date('2026-12-17T21:30:00Z'))).toBe(false);
 });
 it('abre sábado às 08:00 e fecha às 17:30', () => {
  expect(isCafeOpen(new Date('2026-12-19T10:59:00Z'))).toBe(false);
  expect(isCafeOpen(new Date('2026-12-19T11:00:00Z'))).toBe(true);
  expect(isCafeOpen(new Date('2026-12-19T20:29:00Z'))).toBe(true);
  expect(isCafeOpen(new Date('2026-12-19T20:30:00Z'))).toBe(false);
 });
 it('fecha aos domingos, mesmo quando a data UTC ainda é segunda', () => {
  expect(isCafeOpen(new Date('2026-12-20T15:00:00Z'))).toBe(false);
  expect(isCafeOpen(new Date('2026-12-21T01:00:00Z'))).toBe(false);
 });
});
describe('Rotas Google Maps', () => {
 it('codifica origem e usa as coordenadas exatas', () => {
  const url = new URL(directionsUrl(' São Paulo, SP ', 'driving'));
  expect(url.searchParams.get('origin')).toBe('São Paulo, SP');
  expect(url.searchParams.get('destination')).toBe('-22.9022918,-49.6266909');
  expect(url.searchParams.get('api')).toBe('1');
 });
 it('omite origem vazia para Google Maps usar a localização atual', () => {
  expect(new URL(directionsUrl('  ', 'walking')).searchParams.has('origin')).toBe(false);
 });
 it.each(['driving', 'walking', 'transit', 'bicycling'] as const)('preserva o modo %s', mode => {
  expect(new URL(directionsUrl('Ourinhos', mode)).searchParams.get('travelmode')).toBe(mode);
 });
});
