// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface VehicleHistoryRepeatOptions extends RequestOptions {
  /** فقط مرحلهٔ دوم: کدی که شخص با پیامک گرفته. */
  otp?: string;
  /** فقط مرحلهٔ دوم: همان verification_id پاسخ مرحلهٔ اول. به ورودی همان مرحله بسته است. */
  verificationId?: string;
}

/**
 * استعلام دوبارهٔ سوابق خودرو
 *
 * POST /api/v1/vehicle-history-repeat/
 *
 * دومرحله‌ای: بار اول بی otp و verificationId؛ بار دوم همان ورودی به‌علاوهٔ این دو.
 * @param historyTrackingCode کد رهگیری سوابق خودرو. همان history_tracking_code خروجی «سوابق خودرو». کد تأیید تازه به موبایل مالک پیامک می‌شود.
 */
export async function vehicleHistoryRepeat(historyTrackingCode: string, options: VehicleHistoryRepeatOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/vehicle-history-repeat/',
    {
      "historyTrackingCode": historyTrackingCode,
      "otp": options.otp,
      "verification_id": options.verificationId,
    },
    {

    },
    options,
  );
}
