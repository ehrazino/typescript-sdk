// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface ActivePlatesOptions extends RequestOptions {

}

/**
 * استعلام پلاک‌های فعال
 *
 * POST /api/v1/active-plates/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function activePlates(nationalCode: string, mobile: string, options: ActivePlatesOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/active-plates/',
    {
      "nationalCode": nationalCode,
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
