// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface SmsCodeOptions extends RequestOptions {
  /** نام برند در پیامک (اختیاری). فقط برای حساب‌های واسطی که این امکان برایشان باز شده؛ دو تا سی نویسه، فقط حرف، فاصله، نیم‌فاصله و خط تیره. بقیهٔ حساب‌ها این فیلد را نفرستند؛ نام برندشان از پنل، بخش «پیامک»، ثبت می‌شود. */
  brand?: string;
}

/**
 * ارسال کد تأیید پیامکی
 *
 * POST /api/v1/sms-code/
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 * @param code کد تأیید. فقط رقم، چهار تا هشت رقم؛ همان کدی که کاربرتان باید وارد کند.
 */
export async function smsCode(mobile: string, code: string, options: SmsCodeOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/sms-code/',
    {
      "mobile": mobile,
      "code": code,
      "brand": options.brand,
    },
    {

    },
    options,
  );
}
