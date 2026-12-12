// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BillMciOptions extends RequestOptions {

}

/**
 * استعلام قبض همراه اول
 *
 * POST /api/v1/bill-mci/
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function billMci(mobile: string, options: BillMciOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/bill-mci/',
    {
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
