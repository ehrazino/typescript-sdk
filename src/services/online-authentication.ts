// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface OnlineAuthenticationOptions extends RequestOptions {
  /** کد تأیید. اختیاری. نفرستید یا خالی بفرستید: مرحلهٔ اول، کد به موبایل شخص فرستاده می‌شود. کدی که شخص دریافت کرده را بفرستید: مرحلهٔ دوم، کد سنجیده می‌شود. چهار تا هشت رقم. هر مرحله جدا هزینه دارد. */
  otp?: string;
}

/**
 * احراز هویت یکپارچه
 *
 * POST /api/v1/online-authentication/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 * @param birthDate تاریخ تولد. تاریخ شمسی (نه میلادی): سال چهاررقمی، ماه و روز دورقمی. 1370/01/05، 1370-01-05 و 13700105 هر سه پذیرفته می‌شوند.
 */
export async function onlineAuthentication(nationalCode: string, mobile: string, birthDate: string, options: OnlineAuthenticationOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/online-authentication/',
    {
      "nationalCode": nationalCode,
      "mobile": mobile,
      "birthDate": birthDate,
      "otp": options.otp,
    },
    {

    },
    options,
  );
}
