// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface VehicleInfoOptions extends RequestOptions {

}

/**
 * استعلام مشخصات خودرو
 *
 * POST /api/v1/vehicle-info/
 * @param plate 
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 */
export async function vehicleInfo(plate: { left2: string; letter: string; right3: string; iran2: string }, nationalCode: string, options: VehicleInfoOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/vehicle-info/',
    {
      "plate": plate,
      "nationalCode": nationalCode,
    },
    {

    },
    options,
  );
}
