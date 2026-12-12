// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface VehicleHistoryOptions extends RequestOptions {
  /** شمارهٔ برگ سبز. شمارهٔ برگ سبز خودرو، حداکثر پانزده رقم. دست‌کم یکی از این و بارکد خودرو لازم است. */
  bookletNumber?: string;
  /** بارکد خودرو. بارکد خودرو، حداکثر ده رقم. دست‌کم یکی از این و شمارهٔ برگ سبز لازم است. */
  barcode?: string;
  /** فقط مرحلهٔ دوم: کدی که شخص با پیامک گرفته. */
  otp?: string;
  /** فقط مرحلهٔ دوم: همان verification_id پاسخ مرحلهٔ اول. به ورودی همان مرحله بسته است. */
  verificationId?: string;
}

/**
 * استعلام سوابق خودرو پیش از خرید
 *
 * POST /api/v1/vehicle-history/
 *
 * دومرحله‌ای: بار اول بی otp و verificationId؛ بار دوم همان ورودی به‌علاوهٔ این دو.
 * @param nationalCode کد ملی خریدار. ده رقم؛ کد ملی کسی که استعلام را می‌خواهد.
 * @param ownerNationalCode کد ملی مالک. کد ملی مالک (فروشنده)، ده رقم. کد تأیید به موبایل همین شخص پیامک می‌شود.
 */
export async function vehicleHistory(nationalCode: string, ownerNationalCode: string, options: VehicleHistoryOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/vehicle-history/',
    {
      "nationalCode": nationalCode,
      "ownerNationalCode": ownerNationalCode,
      "bookletNumber": options.bookletNumber,
      "barcode": options.barcode,
      "otp": options.otp,
      "verification_id": options.verificationId,
    },
    {

    },
    options,
  );
}
