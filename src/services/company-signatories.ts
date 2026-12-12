// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CompanySignatoriesOptions extends RequestOptions {

}

/**
 * استعلام صاحبان امضای مجاز شرکت
 *
 * POST /api/v1/company-signatories/
 * @param companyNationalId شناسهٔ ملی شخص حقوقی. یازده رقم.
 */
export async function companySignatories(companyNationalId: string, options: CompanySignatoriesOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/company-signatories/',
    {
      "companyNationalId": companyNationalId,
    },
    {

    },
    options,
  );
}
