// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface VehicleFinesDetailsOptions extends RequestOptions {

}

/**
 * خلافی خودرو با جزئیات
 *
 * POST /api/v1/vehicle-fines-details/
 * @param plate 
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function vehicleFinesDetails(plate: { left2: string; letter: string; right3: string; iran2: string }, nationalCode: string, mobile: string, options: VehicleFinesDetailsOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/vehicle-fines-details/',
    {
      "plate": plate,
      "nationalCode": nationalCode,
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
