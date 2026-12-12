// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BillIrancellOptions extends RequestOptions {

}

/**
 * استعلام قبض ایرانسل
 *
 * POST /api/v1/bill-irancell/
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function billIrancell(mobile: string, options: BillIrancellOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/bill-irancell/',
    {
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
