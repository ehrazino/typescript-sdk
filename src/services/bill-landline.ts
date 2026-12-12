// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BillLandlineOptions extends RequestOptions {

}

/**
 * استعلام قبض تلفن ثابت
 *
 * POST /api/v1/bill-landline/
 * @param phoneNumber شماره تلفن ثابت. شمارهٔ تلفن ثابت با کد شهر، یازده رقم، مثل 02188776655.
 */
export async function billLandline(phoneNumber: string, options: BillLandlineOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/bill-landline/',
    {
      "phoneNumber": phoneNumber,
    },
    {

    },
    options,
  );
}
