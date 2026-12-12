// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CardInquiryOptions extends RequestOptions {

}

/**
 * استعلام نام صاحب کارت
 *
 * POST /api/v1/card-inquiry/
 * @param cardNumber شمارهٔ کارت. شانزده رقم، بی فاصله یا با فاصله.
 */
export async function cardInquiry(cardNumber: string, options: CardInquiryOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/card-inquiry/',
    {
      "cardNumber": cardNumber,
    },
    {

    },
    options,
  );
}
