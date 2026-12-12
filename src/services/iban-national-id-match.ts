// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface IbanNationalIdMatchOptions extends RequestOptions {

}

/**
 * تطابق کد ملی و شبا
 *
 * POST /api/v1/iban-national-id-match/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param birthDate تاریخ تولد. تاریخ شمسی (نه میلادی): سال چهاررقمی، ماه و روز دورقمی. 1370/01/05، 1370-01-05 و 13700105 هر سه پذیرفته می‌شوند.
 * @param iban شبا. IR و ۲۴ رقم، بی فاصله.
 */
export async function ibanNationalIdMatch(nationalCode: string, birthDate: string, iban: string, options: IbanNationalIdMatchOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/iban-national-id-match/',
    {
      "nationalCode": nationalCode,
      "birthDate": birthDate,
      "iban": iban,
    },
    {

    },
    options,
  );
}
