// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface FaceVerificationOptions extends RequestOptions {

}

/**
 * احراز هویت تصویری
 *
 * POST /api/v1/face-verification/ (multipart)
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param birthDate تاریخ تولد. تاریخ شمسی (نه میلادی): سال چهاررقمی، ماه و روز دورقمی. 1370/01/05، 1370-01-05 و 13700105 هر سه پذیرفته می‌شوند.
 * @param nationalCardSerial سریال کارت ملی. ده نویسهٔ پشت کارت ملی هوشمند، مثل 1A12345678. برای احراز تصویری و ویدئویی الزامی است؛ سامانهٔ مرجع بی آن تصویر ثبت احوال را نمی‌دهد.
 * @param face تصویر چهره. فایل JPEG، PNG یا WebP، حداکثر ۳۰۲۴ کیلوبایت.
 */
export async function faceVerification(nationalCode: string, birthDate: string, nationalCardSerial: string, face: FileInput, options: FaceVerificationOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/face-verification/',
    {
      "nationalCode": nationalCode,
      "birthDate": birthDate,
      "nationalCardSerial": nationalCardSerial,
    },
    {
      "face": face,
    },
    options,
  );
}
