// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface PassportStatusOptions extends RequestOptions {

}

/**
 * استعلام وضعیت گذرنامه
 *
 * POST /api/v1/passport-status/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function passportStatus(nationalCode: string, mobile: string, options: PassportStatusOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/passport-status/',
    {
      "nationalCode": nationalCode,
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
