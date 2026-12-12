// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BouncedCheckOptions extends RequestOptions {
  /** نوع تابعیت. 1 یا 2؛ اگر نفرستید، 1. */
  nationalityType?: number;
}

/**
 * استعلام چک برگشتی
 *
 * POST /api/v1/bounced-check/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 */
export async function bouncedCheck(nationalCode: string, options: BouncedCheckOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/bounced-check/',
    {
      "nationalCode": nationalCode,
      "nationalityType": options.nationalityType,
    },
    {

    },
    options,
  );
}
