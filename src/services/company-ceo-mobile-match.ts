// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CompanyCeoMobileMatchOptions extends RequestOptions {

}

/**
 * تطبیق شناسه ملی شرکت با موبایل مدیرعامل
 *
 * POST /api/v1/company-ceo-mobile-match/
 * @param companyNationalId شناسهٔ ملی شخص حقوقی. یازده رقم.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function companyCeoMobileMatch(companyNationalId: string, mobile: string, options: CompanyCeoMobileMatchOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/company-ceo-mobile-match/',
    {
      "companyNationalId": companyNationalId,
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
