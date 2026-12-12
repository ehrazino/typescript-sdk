// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface PostalTrackingOptions extends RequestOptions {

}

/**
 * رهگیری مرسوله پستی
 *
 * POST /api/v1/postal-tracking/
 * @param trackingCode کد رهگیری مرسوله. ده تا سی رقم، همان که روی رسید پست آمده.
 */
export async function postalTracking(trackingCode: string, options: PostalTrackingOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/postal-tracking/',
    {
      "trackingCode": trackingCode,
    },
    {

    },
    options,
  );
}
