// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface AccountToIbanOptions extends RequestOptions {

}

/**
 * تبدیل حساب به شبا
 *
 * POST /api/v1/account-to-iban/
 * @param bankAccount شمارهٔ حساب. شماره حساب دقیقاً با همان قالبی که بانک داده؛ اگر خط تیره، اسلش یا نقطه دارد، همان‌طور بفرستید.
 * @param bank بانک. شناسهٔ لاتین بانک از جدول «کد بانک‌ها»، مثل mellat. کد سه‌رقمی بانک در شبا (مثل 012) هم پذیرفته می‌شود.
 */
export async function accountToIban(bankAccount: string, bank: string, options: AccountToIbanOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/account-to-iban/',
    {
      "bankAccount": bankAccount,
      "bank": bank,
    },
    {

    },
    options,
  );
}
