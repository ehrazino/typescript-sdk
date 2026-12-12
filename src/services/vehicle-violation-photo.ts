// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface VehicleViolationPhotoOptions extends RequestOptions {

}

/**
 * استعلام عکس تخلف خودرو
 *
 * POST /api/v1/vehicle-violation-photo/
 * @param plate 
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 * @param serialNo شناسهٔ تخلف. همان serial_no یک تخلف در خروجی «خلافی با جزئیات»، با رقم. فقط برای تخلفی که has_image آن true است عکس دارد.
 */
export async function vehicleViolationPhoto(plate: { left2: string; letter: string; right3: string; iran2: string }, nationalCode: string, mobile: string, serialNo: string, options: VehicleViolationPhotoOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/vehicle-violation-photo/',
    {
      "plate": plate,
      "nationalCode": nationalCode,
      "mobile": mobile,
      "serialNo": serialNo,
    },
    {

    },
    options,
  );
}
