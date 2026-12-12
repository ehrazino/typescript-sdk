// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface AddressLookupOptions extends RequestOptions {

}

/**
 * تبدیل کد پستی به آدرس
 *
 * POST /api/v1/address-lookup/
 * @param postalCode کد پستی. ده رقم.
 */
export async function addressLookup(postalCode: string, options: AddressLookupOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/address-lookup/',
    {
      "postalCode": postalCode,
    },
    {

    },
    options,
  );
}
