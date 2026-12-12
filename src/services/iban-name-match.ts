// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface IbanNameMatchOptions extends RequestOptions {

}

/**
 * تطابق شبا و نام
 *
 * POST /api/v1/iban-name-match/
 * @param iban شبا. IR و ۲۴ رقم، بی فاصله.
 * @param name نام. نام و نام خانوادگی به فارسی، دست‌کم سه حرف.
 */
export async function ibanNameMatch(iban: string, name: string, options: IbanNameMatchOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/iban-name-match/',
    {
      "iban": iban,
      "name": name,
    },
    {

    },
    options,
  );
}
