// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface PlateHistoryOptions extends RequestOptions {

}

/**
 * استعلام تاریخچه پلاک
 *
 * POST /api/v1/plate-history/
 * @param plate 
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 */
export async function plateHistory(plate: { left2: string; letter: string; right3: string; iran2: string }, nationalCode: string, options: PlateHistoryOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/plate-history/',
    {
      "plate": plate,
      "nationalCode": nationalCode,
    },
    {

    },
    options,
  );
}
