// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface SmsOtpOptions extends RequestOptions {
  /** فقط مرحلهٔ دوم: کدی که شخص با پیامک گرفته. */
  otp?: string;
  /** فقط مرحلهٔ دوم: همان verification_id پاسخ مرحلهٔ اول. به ورودی همان مرحله بسته است. */
  verificationId?: string;
}

/**
 * کد یکبارمصرف پیامکی
 *
 * POST /api/v1/sms-otp/
 *
 * دومرحله‌ای: بار اول بی otp و verificationId؛ بار دوم همان ورودی به‌علاوهٔ این دو.
 * @param mobile شماره موبایل. یازده رقم که با 09 شروع می‌شود. کد تأیید به همین شماره پیامک می‌شود.
 */
export async function smsOtp(mobile: string, options: SmsOtpOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/sms-otp/',
    {
      "mobile": mobile,
      "otp": options.otp,
      "verification_id": options.verificationId,
    },
    {

    },
    options,
  );
}
