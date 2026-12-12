// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface IbanInquiryOptions extends RequestOptions {

}

/**
 * استعلام شماره شبا
 *
 * POST /api/v1/iban-inquiry/
 * @param iban شبا. IR و ۲۴ رقم، بی فاصله.
 */
export async function ibanInquiry(iban: string, options: IbanInquiryOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/iban-inquiry/',
    {
      "iban": iban,
    },
    {

    },
    options,
  );
}
