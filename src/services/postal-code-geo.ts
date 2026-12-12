// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface PostalCodeGeoOptions extends RequestOptions {

}

/**
 * مختصات جغرافیایی کد پستی
 *
 * POST /api/v1/postal-code-geo/
 * @param postalCode کد پستی. ده رقم.
 */
export async function postalCodeGeo(postalCode: string, options: PostalCodeGeoOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/postal-code-geo/',
    {
      "postalCode": postalCode,
    },
    {

    },
    options,
  );
}
