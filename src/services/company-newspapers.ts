// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CompanyNewspapersOptions extends RequestOptions {

}

/**
 * استعلام آگهی تغییرات شرکت
 *
 * POST /api/v1/company-newspapers/
 * @param companyNationalId شناسهٔ ملی شخص حقوقی. یازده رقم.
 */
export async function companyNewspapers(companyNationalId: string, options: CompanyNewspapersOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/company-newspapers/',
    {
      "companyNationalId": companyNationalId,
    },
    {

    },
    options,
  );
}
