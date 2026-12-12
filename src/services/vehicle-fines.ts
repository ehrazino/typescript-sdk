// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface VehicleFinesOptions extends RequestOptions {

}

/**
 * استعلام خلافی خودرو
 *
 * POST /api/v1/vehicle-fines/
 * @param plate 
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function vehicleFines(plate: { left2: string; letter: string; right3: string; iran2: string }, nationalCode: string, mobile: string, options: VehicleFinesOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/vehicle-fines/',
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
