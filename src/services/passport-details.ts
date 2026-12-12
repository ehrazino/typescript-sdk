// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface PassportDetailsOptions extends RequestOptions {

}

/**
 * استعلام گذرنامه عادی و زیارتی
 *
 * POST /api/v1/passport-details/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 */
export async function passportDetails(nationalCode: string, options: PassportDetailsOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/passport-details/',
    {
      "nationalCode": nationalCode,
    },
    {

    },
    options,
  );
}
