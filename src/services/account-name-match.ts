// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface AccountNameMatchOptions extends RequestOptions {

}

/**
 * تطابق شماره حساب و نام
 *
 * POST /api/v1/account-name-match/
 * @param bank بانک. شناسهٔ لاتین بانک از جدول «کد بانک‌ها»، مثل mellat. کد سه‌رقمی بانک در شبا (مثل 012) هم پذیرفته می‌شود.
 * @param bankAccount شمارهٔ حساب. شماره حساب دقیقاً با همان قالبی که بانک داده؛ اگر خط تیره، اسلش یا نقطه دارد، همان‌طور بفرستید.
 * @param name نام. نام و نام خانوادگی به فارسی، دست‌کم سه حرف.
 */
export async function accountNameMatch(bank: string, bankAccount: string, name: string, options: AccountNameMatchOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/account-name-match/',
    {
      "bank": bank,
      "bankAccount": bankAccount,
      "name": name,
    },
    {

    },
    options,
  );
}
