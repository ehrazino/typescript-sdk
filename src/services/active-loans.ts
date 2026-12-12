// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface ActiveLoansOptions extends RequestOptions {

}

/**
 * استعلام تسهیلات فعال بانکی
 *
 * POST /api/v1/active-loans/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 */
export async function activeLoans(nationalCode: string, options: ActiveLoansOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/active-loans/',
    {
      "nationalCode": nationalCode,
    },
    {

    },
    options,
  );
}
