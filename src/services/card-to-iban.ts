// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CardToIbanOptions extends RequestOptions {

}

/**
 * تبدیل کارت به شبا
 *
 * POST /api/v1/card-to-iban/
 * @param cardNumber شمارهٔ کارت. شانزده رقم، بی فاصله یا با فاصله.
 */
export async function cardToIban(cardNumber: string, options: CardToIbanOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/card-to-iban/',
    {
      "cardNumber": cardNumber,
    },
    {

    },
    options,
  );
}
