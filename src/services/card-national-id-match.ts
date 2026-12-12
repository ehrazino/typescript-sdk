// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface CardNationalIdMatchOptions extends RequestOptions {

}

/**
 * تطابق کد ملی و کارت
 *
 * POST /api/v1/card-national-id-match/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param birthDate تاریخ تولد. تاریخ شمسی (نه میلادی): سال چهاررقمی، ماه و روز دورقمی. 1370/01/05، 1370-01-05 و 13700105 هر سه پذیرفته می‌شوند.
 * @param cardNumber شمارهٔ کارت. شانزده رقم، بی فاصله یا با فاصله.
 */
export async function cardNationalIdMatch(nationalCode: string, birthDate: string, cardNumber: string, options: CardNationalIdMatchOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/card-national-id-match/',
    {
      "nationalCode": nationalCode,
      "birthDate": birthDate,
      "cardNumber": cardNumber,
    },
    {

    },
    options,
  );
}
