// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface NationalIdInquiryOptions extends RequestOptions {

}

/**
 * استعلام اطلاعات هویتی
 *
 * POST /api/v1/national-id-inquiry/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param birthDate تاریخ تولد. تاریخ شمسی (نه میلادی): سال چهاررقمی، ماه و روز دورقمی. 1370/01/05، 1370-01-05 و 13700105 هر سه پذیرفته می‌شوند.
 */
export async function nationalIdInquiry(nationalCode: string, birthDate: string, options: NationalIdInquiryOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/national-id-inquiry/',
    {
      "nationalCode": nationalCode,
      "birthDate": birthDate,
    },
    {

    },
    options,
  );
}
