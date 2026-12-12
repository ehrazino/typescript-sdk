// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { config, SDK_VERSION } from './config.js';

/**
 * خروجی همهٔ فراخوان‌ها. هیچ تابعی reject نمی‌شود.
 *
 * - `code`: `'ok'`، یا کد خطای API (مثل `'not_found'`)، یا
 *   `'network_error'` و `'invalid_response'` برای خطای راه.
 * - `data`: پاسخ سرویس؛ برای ناموفق، شیء error کامل (با fields).
 * - `httpStatus`: صفر یعنی پاسخی نیامد.
 */
export interface EhrazinoResult<T = Record<string, unknown>> {
  success: boolean;
  code: string;
  message: string;
  data: T | null;
  billing: { amountRial: number; balanceRial: number } | null;
  requestId: string | null;
  httpStatus: number;
}

export interface RequestOptions {
  apiKey?: string;
  timeoutSeconds?: number;
  idempotencyKey?: string;
}

/** مسیر فایل روی دیسک، یا محتوای فایل. */
export type FileInput = string | Blob | Uint8Array;

function result(
  success: boolean,
  code: string,
  message: string,
  data: unknown = null,
  billing: EhrazinoResult['billing'] = null,
  requestId: string | null = null,
  httpStatus = 0,
): EhrazinoResult {
  return { success, code, message, data: data as Record<string, unknown> | null, billing, requestId, httpStatus };
}

async function toBlob(input: FileInput): Promise<{ blob: Blob; name: string }> {
  if (typeof input === 'string') {
    const bytes = await readFile(input);
    return { blob: new Blob([Uint8Array.from(bytes)]), name: basename(input) };
  }
  if (input instanceof Blob) return { blob: input, name: 'upload' };
  // کپی در Uint8Array تازه: TypeScript ۵٫۷ به بعد Uint8Array با SharedArrayBuffer را BlobPart نمی‌داند.
  return { blob: new Blob([Uint8Array.from(input)]), name: 'upload' };
}

export async function request(
  method: 'GET' | 'POST',
  path: string,
  json: Record<string, unknown> = {},
  files: Record<string, FileInput | undefined> = {},
  options: RequestOptions = {},
): Promise<EhrazinoResult> {
  const apiKey = options.apiKey ?? config.apiKey;
  if (!apiKey) return result(false, 'missing_api_key', 'کلید API تنظیم نشده است (EHRAZINO_API_KEY).');

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    Accept: 'application/json',
    'User-Agent': `ehrazino-typescript-sdk/${SDK_VERSION}`,
  };
  if (options.idempotencyKey) headers['Idempotency-Key'] = options.idempotencyKey;

  const fields = Object.entries(json).filter(([, v]) => v !== undefined && v !== null);
  const fileFields = Object.entries(files).filter((e): e is [string, FileInput] => e[1] !== undefined);

  let body: string | FormData | undefined;
  try {
    if (method !== 'GET') {
      if (fileFields.length > 0) {
        const form = new FormData();
        for (const [k, v] of fields) form.append(k, typeof v === 'string' ? v : JSON.stringify(v));
        for (const [k, v] of fileFields) {
          const { blob, name } = await toBlob(v);
          form.append(k, blob, name);
        }
        body = form;
      } else {
        headers['Content-Type'] = 'application/json';
        body = JSON.stringify(Object.fromEntries(fields));
      }
    }
  } catch (error) {
    return result(false, 'file_not_readable', `فایل خوانده نمی‌شود: ${(error as Error).message}`);
  }

  let response: Response;
  try {
    response = await fetch(config.baseUrl.replace(/\/$/, '') + path, {
      method,
      headers,
      // null و نه undefined: با exactOptionalPropertyTypes پروژهٔ مشتری هم کامپایل شود.
      body: body ?? null,
      signal: AbortSignal.timeout((options.timeoutSeconds ?? config.timeoutSeconds) * 1000),
    });
  } catch (error) {
    return result(false, 'network_error', `پاسخی نیامد: ${(error as Error).message}`);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  if (typeof payload !== 'object' || payload === null || !('ok' in payload)) {
    return result(false, 'invalid_response', `پاسخ JSON معتبر نبود (HTTP ${response.status}).`, null, null, null, response.status);
  }
  const p = payload as Record<string, unknown>;
  const billing = typeof p['billing'] === 'object' && p['billing'] !== null ? (p['billing'] as EhrazinoResult['billing']) : null;
  const requestId = typeof p['requestId'] === 'string' ? p['requestId'] : null;
  if (p['ok'] === true) {
    // موجودی (/api/v1/balance/) بی data است؛ همان بدنه برمی‌گردد.
    return result(true, 'ok', '', 'data' in p ? p['data'] : p, billing, requestId, response.status);
  }
  const error = (typeof p['error'] === 'object' && p['error'] !== null ? p['error'] : {}) as Record<string, unknown>;
  return result(false, String(error['code'] ?? 'unknown_error'), String(error['message'] ?? ''), error, billing, requestId, response.status);
}

/** موجودی قابل خرج و مبلغ قفل‌شده، به ریال. مبلغی کسر نمی‌شود. */
export async function balance(options: RequestOptions = {}): Promise<EhrazinoResult> {
  return request('GET', '/api/v1/balance/', {}, {}, options);
}
