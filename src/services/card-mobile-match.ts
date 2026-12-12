// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CardMobileMatchOptions extends RequestOptions {

}

/**
 * تطابق کارت و موبایل
 *
 * POST /api/v1/card-mobile-match/
 * @param cardNumber شمارهٔ کارت. شانزده رقم، بی فاصله یا با فاصله.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function cardMobileMatch(cardNumber: string, mobile: string, options: CardMobileMatchOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/card-mobile-match/',
    {
      "cardNumber": cardNumber,
      "mobile": mobile,
    },
    {

    },
    options,
  );
}
