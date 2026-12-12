// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface ShahkarSmsVerifiedOptions extends RequestOptions {
  /** فقط مرحلهٔ دوم: کدی که شخص با پیامک گرفته. */
  otp?: string;
  /** فقط مرحلهٔ دوم: همان verification_id پاسخ مرحلهٔ اول. به ورودی همان مرحله بسته است. */
  verificationId?: string;
}

/**
 * شاهکار با تأیید پیامکی
 *
 * POST /api/v1/shahkar-sms-verified/
 *
 * دومرحله‌ای: بار اول بی otp و verificationId؛ بار دوم همان ورودی به‌علاوهٔ این دو.
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param mobile شماره موبایل. یازده رقم که با 09 شروع می‌شود. کد تأیید به همین شماره پیامک می‌شود.
 */
export async function shahkarSmsVerified(nationalCode: string, mobile: string, options: ShahkarSmsVerifiedOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/shahkar-sms-verified/',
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
