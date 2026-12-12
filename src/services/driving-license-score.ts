// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface DrivingLicenseScoreOptions extends RequestOptions {

}

/**
 * استعلام نمره منفی گواهینامه
 *
 * POST /api/v1/driving-license-score/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 * @param licenseNumber شمارهٔ گواهینامه. شمارهٔ روی کارت گواهینامه، پنج تا پانزده رقم.
 */
export async function drivingLicenseScore(nationalCode: string, mobile: string, licenseNumber: string, options: DrivingLicenseScoreOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/driving-license-score/',
    {
      "nationalCode": nationalCode,
      "mobile": mobile,
      "licenseNumber": licenseNumber,
    },
    {

    },
    options,
  );
}
