import { Refusal } from './http.js';

type Body = Record<string, unknown>;

export function text(body: Body, key: string, label: string, max: number): string {
  const value = optionalText(body, key, label, max);
  if (!value) throw new Refusal(400, `${label} is missing.`);
  return value;
}

export function optionalText(body: Body, key: string, label: string, max: number): string {
  const value = body[key] ?? '';
  if (typeof value !== 'string') throw new Refusal(400, `${label} is not valid.`);
  const trimmed = value.trim();
  if (trimmed.length > max) throw new Refusal(400, `${label} is too long (at most ${max} characters).`);
  if (trimmed.includes('\u0000')) throw new Refusal(400, `${label} is not valid.`);
  return trimmed;
}

export function email(body: Body, key: string, label: string): string {
  const value = text(body, key, label, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) throw new Refusal(400, `${label} is not valid.`);
  return value;
}

export function number(body: Body, key: string, label: string, min: number, max: number): number {
  const raw = body[key];
  const value = typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : raw;
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) {
    throw new Refusal(400, `${label} must be a number from ${min} to ${max}.`);
  }
  return value;
}

export function whole(body: Body, key: string, label: string, min: number, max: number): number {
  const value = number(body, key, label, min, max);
  if (!Number.isInteger(value)) throw new Refusal(400, `${label} must be a whole number.`);
  return value;
}

export function oneOf<T extends string>(body: Body, key: string, label: string, options: readonly T[]): T {
  const value = body[key];
  if (!options.includes(value as T)) throw new Refusal(400, `${label} is not valid.`);
  return value as T;
}

export function uuid(value: unknown, label: string): string {
  if (typeof value !== 'string' || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value)) {
    throw new Refusal(400, `${label} is not valid.`);
  }
  return value.toLowerCase();
}

export function day(body: Body, key: string, label: string): string {
  const value = text(body, key, label, 10);
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00Z`) : undefined;
  if (!parsed || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw new Refusal(400, `${label} is not a date.`);
  }
  return value;
}
