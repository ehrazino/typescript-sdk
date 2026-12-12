// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CompanyInquiryOptions extends RequestOptions {

}

/**
 * استعلام اطلاعات شرکت
 *
 * POST /api/v1/company-inquiry/
 * @param companyNationalId شناسهٔ ملی شخص حقوقی. یازده رقم.
 */
export async function companyInquiry(companyNationalId: string, options: CompanyInquiryOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/company-inquiry/',
    {
      "companyNationalId": companyNationalId,
    },
    {

    },
    options,
  );
}
