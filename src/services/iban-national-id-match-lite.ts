// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface IbanNationalIdMatchLiteOptions extends RequestOptions {

}

/**
 * تطابق کد ملی و شبا بدون تاریخ تولد
 *
 * POST /api/v1/iban-national-id-match-lite/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param iban شبا. IR و ۲۴ رقم، بی فاصله.
 */
export async function ibanNationalIdMatchLite(nationalCode: string, iban: string, options: IbanNationalIdMatchLiteOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/iban-national-id-match-lite/',
    {
      "nationalCode": nationalCode,
      "iban": iban,
    },
    {

    },
    options,
  );
}
