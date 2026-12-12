// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BillElectricityOptions extends RequestOptions {

}

/**
 * استعلام قبض برق
 *
 * POST /api/v1/bill-electricity/
 * @param billId شناسهٔ قبض. شش تا سیزده رقم.
 */
export async function billElectricity(billId: string, options: BillElectricityOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/bill-electricity/',
    {
      "billId": billId,
    },
    {

    },
    options,
  );
}
