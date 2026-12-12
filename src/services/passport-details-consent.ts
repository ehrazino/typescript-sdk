// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface PassportDetailsConsentOptions extends RequestOptions {
  /** فقط مرحلهٔ دوم: کدی که شخص با پیامک گرفته. */
  otp?: string;
  /** فقط مرحلهٔ دوم: همان verification_id پاسخ مرحلهٔ اول. به ورودی همان مرحله بسته است. */
  verificationId?: string;
}

/**
 * استعلام گذرنامه عادی و زیارتی با تأیید صاحب آن
 *
 * POST /api/v1/passport-details-consent/
 *
 * دومرحله‌ای: بار اول بی otp و verificationId؛ بار دوم همان ورودی به‌علاوهٔ این دو.
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شمارهٔ موبایل. یازده رقم که با 09 شروع می‌شود.
 */
export async function passportDetailsConsent(nationalCode: string, mobile: string, options: PassportDetailsConsentOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/passport-details-consent/',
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
