// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CardNameMatchOptions extends RequestOptions {

}

/**
 * تطابق کارت و نام
 *
 * POST /api/v1/card-name-match/
 * @param cardNumber شمارهٔ کارت. شانزده رقم، بی فاصله یا با فاصله.
 * @param name نام. نام و نام خانوادگی به فارسی، دست‌کم سه حرف.
 */
export async function cardNameMatch(cardNumber: string, name: string, options: CardNameMatchOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/card-name-match/',
    {
      "cardNumber": cardNumber,
      "name": name,
    },
    {

    },
    options,
  );
}
