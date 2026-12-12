// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface VehicleCardsOptions extends RequestOptions {

}

/**
 * استعلام کارت و سند خودرو
 *
 * POST /api/v1/vehicle-cards/
 * @param plate 
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 */
export async function vehicleCards(plate: { left2: string; letter: string; right3: string; iran2: string }, nationalCode: string, options: VehicleCardsOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/vehicle-cards/',
    {
      "plate": plate,
      "nationalCode": nationalCode,
    },
    {

    },
    options,
  );
}
