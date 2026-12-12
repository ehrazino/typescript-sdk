// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface DrivingLicenseOptions extends RequestOptions {

}

/**
 * استعلام وضعیت گواهینامه
 *
 * POST /api/v1/driving-license/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function drivingLicense(nationalCode: string, mobile: string, options: DrivingLicenseOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/driving-license/',
    {
      "nationalCode": nationalCode,
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
