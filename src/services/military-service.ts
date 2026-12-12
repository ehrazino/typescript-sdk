// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface MilitaryServiceOptions extends RequestOptions {

}

/**
 * استعلام وضعیت نظام وظیفه
 *
 * POST /api/v1/military-service/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 */
export async function militaryService(nationalCode: string, options: MilitaryServiceOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/military-service/',
    {
      "nationalCode": nationalCode,
    },
    {

    },
    options,
  );
}
