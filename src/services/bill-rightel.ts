// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BillRightelOptions extends RequestOptions {

}

/**
 * استعلام قبض رایتل
 *
 * POST /api/v1/bill-rightel/
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function billRightel(mobile: string, options: BillRightelOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/bill-rightel/',
    {
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
