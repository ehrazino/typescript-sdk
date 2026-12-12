// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface EducationalExemptionOptions extends RequestOptions {

}

/**
 * استعلام معافیت تحصیلی
 *
 * POST /api/v1/educational-exemption/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 */
export async function educationalExemption(nationalCode: string, options: EducationalExemptionOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/educational-exemption/',
    {
      "nationalCode": nationalCode,
    },
    {

    },
    options,
  );
}
