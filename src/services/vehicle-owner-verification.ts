// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface VehicleOwnerVerificationOptions extends RequestOptions {
  /** بارکد پشت کارت خودرو. شمارهٔ بارکد پشت کارت خودرو، با رقم. دست‌کم یکی از این و شمارهٔ سند لازم است. */
  cardNo?: string;
  /** شمارهٔ سند خودرو. شمارهٔ سند خودرو، با رقم. دست‌کم یکی از این و بارکد پشت کارت لازم است. */
  certificateNo?: string;
  /** فقط مرحلهٔ دوم: کدی که شخص با پیامک گرفته. */
  otp?: string;
  /** فقط مرحلهٔ دوم: همان verification_id پاسخ مرحلهٔ اول. به ورودی همان مرحله بسته است. */
  verificationId?: string;
}

/**
 * احراز مالکیت خودرو
 *
 * POST /api/v1/vehicle-owner-verification/
 *
 * دومرحله‌ای: بار اول بی otp و verificationId؛ بار دوم همان ورودی به‌علاوهٔ این دو.
 * @param nationalCode کد ملی مالک. ده رقم. کد تأیید به موبایل ثبت‌شدهٔ همین شخص پیامک می‌شود.
 */
export async function vehicleOwnerVerification(nationalCode: string, options: VehicleOwnerVerificationOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/vehicle-owner-verification/',
    {
      "nationalCode": nationalCode,
      "cardNo": options.cardNo,
      "certificateNo": options.certificateNo,
      "otp": options.otp,
      "verification_id": options.verificationId,
    },
    {

    },
    options,
  );
}
