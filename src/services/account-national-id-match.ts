// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface AccountNationalIdMatchOptions extends RequestOptions {

}

/**
 * تطابق کد ملی و شماره حساب
 *
 * POST /api/v1/account-national-id-match/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param birthDate تاریخ تولد. تاریخ شمسی (نه میلادی): سال چهاررقمی، ماه و روز دورقمی. 1370/01/05، 1370-01-05 و 13700105 هر سه پذیرفته می‌شوند.
 * @param bank بانک. شناسهٔ لاتین بانک از جدول «کد بانک‌ها»، مثل mellat. کد سه‌رقمی بانک در شبا (مثل 012) هم پذیرفته می‌شود.
 * @param bankAccount شمارهٔ حساب. شماره حساب دقیقاً با همان قالبی که بانک داده؛ اگر خط تیره، اسلش یا نقطه دارد، همان‌طور بفرستید.
 */
export async function accountNationalIdMatch(nationalCode: string, birthDate: string, bank: string, bankAccount: string, options: AccountNationalIdMatchOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/account-national-id-match/',
    {
      "nationalCode": nationalCode,
      "birthDate": birthDate,
      "bank": bank,
      "bankAccount": bankAccount,
    },
    {

    },
    options,
  );
}
