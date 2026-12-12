// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface FoundMotorcycleOptions extends RequestOptions {
  /** شمارهٔ کلاسهٔ آگاهی. شمارهٔ کلاسهٔ پرونده در آگاهی. دست‌کم یکی از این و کلاسهٔ کلانتری لازم است. */
  agahiCaseNumber?: string;
  /** شمارهٔ کلاسهٔ کلانتری. شمارهٔ کلاسهٔ پرونده در کلانتری. دست‌کم یکی از این و کلاسهٔ آگاهی لازم است. */
  kalantariCaseNumber?: string;
}

/**
 * استعلام موتورسیکلت کشف‌شده
 *
 * POST /api/v1/found-motorcycle/
 * @param vin شمارهٔ شاسی (VIN). شمارهٔ شاسی یا تنه، پنج تا ۲۵ نویسهٔ لاتین و رقم؛ فاصله و خط تیره برداشته می‌شوند.
 */
export async function foundMotorcycle(vin: string, options: FoundMotorcycleOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/found-motorcycle/',
    {
      "vin": vin,
      "agahiCaseNumber": options.agahiCaseNumber,
      "kalantariCaseNumber": options.kalantariCaseNumber,
    },
    {

    },
    options,
  );
}
