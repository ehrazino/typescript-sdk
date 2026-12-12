// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface LivenessOptions extends RequestOptions {

}

/**
 * احراز هویت ویدئویی
 *
 * POST /api/v1/liveness/ (multipart)
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param birthDate تاریخ تولد. تاریخ شمسی (نه میلادی): سال چهاررقمی، ماه و روز دورقمی. 1370/01/05، 1370-01-05 و 13700105 هر سه پذیرفته می‌شوند.
 * @param nationalCardSerial سریال کارت ملی. ده نویسهٔ پشت کارت ملی هوشمند، مثل 1A12345678. برای احراز تصویری و ویدئویی الزامی است؛ سامانهٔ مرجع بی آن تصویر ثبت احوال را نمی‌دهد.
 * @param line متن خوانده‌شده در ویدیو. متنی که شخص در ویدیو بلند می‌خواند، همان‌طور که به او نشان داده‌اید؛ دو تا دویست نویسه. گفتار ویدیو با همین سنجیده می‌شود.
 * @param video ویدیوی احراز هویت. فایل MP4، MOV، WebM یا MKV، حداکثر ۴۰۲۴۰ کیلوبایت.
 */
export async function liveness(nationalCode: string, birthDate: string, nationalCardSerial: string, line: string, video: FileInput, options: LivenessOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/liveness/',
    {
      "nationalCode": nationalCode,
      "birthDate": birthDate,
      "nationalCardSerial": nationalCardSerial,
      "line": line,
    },
    {
      "video": video,
    },
    options,
  );
}
