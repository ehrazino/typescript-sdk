// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CardToAccountOptions extends RequestOptions {

}

/**
 * تبدیل کارت به حساب
 *
 * POST /api/v1/card-to-account/
 * @param cardNumber شمارهٔ کارت. شانزده رقم، بی فاصله یا با فاصله.
 */
export async function cardToAccount(cardNumber: string, options: CardToAccountOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/card-to-account/',
    {
      "cardNumber": cardNumber,
    },
    {

    },
    options,
  );
}
