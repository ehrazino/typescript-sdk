// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface ChequeColorOptions extends RequestOptions {

}

/**
 * استعلام رنگ چک صیادی
 *
 * POST /api/v1/cheque-color/
 * @param nationalCode کد ملی یا شناسهٔ ملی صادرکنندهٔ چک. شخص حقیقی: کد ملی ده‌رقمی. شخص حقوقی: شناسهٔ ملی یازده‌رقمی شرکت.
 */
export async function chequeColor(nationalCode: string, options: ChequeColorOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/cheque-color/',
    {
      "nationalCode": nationalCode,
    },
    {

    },
    options,
  );
}
