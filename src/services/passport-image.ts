// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface PassportImageOptions extends RequestOptions {
  /** فقط مرحلهٔ دوم: کدی که شخص با پیامک گرفته. */
  otp?: string;
  /** فقط مرحلهٔ دوم: همان verification_id پاسخ مرحلهٔ اول. به ورودی همان مرحله بسته است. */
  verificationId?: string;
}

/**
 * تصویر صفحهٔ اول گذرنامه
 *
 * POST /api/v1/passport-image/
 *
 * دومرحله‌ای: بار اول بی otp و verificationId؛ بار دوم همان ورودی به‌علاوهٔ این دو.
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function passportImage(nationalCode: string, mobile: string, options: PassportImageOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/passport-image/',
    {
      "nationalCode": nationalCode,
      "mobile": mobile,
      "otp": options.otp,
      "verification_id": options.verificationId,
    },
    {

    },
    options,
  );
}
