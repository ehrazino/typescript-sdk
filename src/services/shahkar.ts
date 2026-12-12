// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface ShahkarOptions extends RequestOptions {

}

/**
 * استعلام شاهکار
 *
 * POST /api/v1/shahkar/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function shahkar(nationalCode: string, mobile: string, options: ShahkarOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/shahkar/',
    {
      "nationalCode": nationalCode,
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
