// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BillWaterOptions extends RequestOptions {

}

/**
 * استعلام قبض آب
 *
 * POST /api/v1/bill-water/
 * @param billId شناسهٔ قبض. شش تا سیزده رقم.
 */
export async function billWater(billId: string, options: BillWaterOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/bill-water/',
    {
      "billId": billId,
    },
    {

    },
    options,
  );
}
