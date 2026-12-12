// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface SanaInquiryOptions extends RequestOptions {

}

/**
 * استعلام کد ثنا
 *
 * POST /api/v1/sana-inquiry/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function sanaInquiry(nationalCode: string, mobile: string, options: SanaInquiryOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/sana-inquiry/',
    {
      "nationalCode": nationalCode,
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
