// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface TaxRecordsOptions extends RequestOptions {

}

/**
 * استعلام پرونده مالیاتی
 *
 * POST /api/v1/tax-records/
 * @param nationalCode کد ملی یا شناسهٔ ملی. شخص حقیقی: کد ملی ده‌رقمی. شخص حقوقی: شناسهٔ ملی یازده‌رقمی شرکت.
 */
export async function taxRecords(nationalCode: string, options: TaxRecordsOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/tax-records/',
    {
      "nationalCode": nationalCode,
    },
    {

    },
    options,
  );
}
