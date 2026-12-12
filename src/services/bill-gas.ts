// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BillGasOptions extends RequestOptions {

}

/**
 * استعلام قبض گاز
 *
 * POST /api/v1/bill-gas/
 * @param billId شناسهٔ قبض. شش تا سیزده رقم.
 */
export async function billGas(billId: string, options: BillGasOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/bill-gas/',
    {
      "billId": billId,
    },
    {

    },
    options,
  );
}
