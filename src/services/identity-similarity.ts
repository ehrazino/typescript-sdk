// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface IdentitySimilarityOptions extends RequestOptions {

}

/**
 * تطابق درصدی اطلاعات هویتی
 *
 * POST /api/v1/identity-similarity/
 * @param nationalCode کد ملی. ده رقم، با رقم کنترل معتبر.
 * @param birthDate تاریخ تولد. تاریخ شمسی (نه میلادی): سال چهاررقمی، ماه و روز دورقمی. 1370/01/05، 1370-01-05 و 13700105 هر سه پذیرفته می‌شوند.
 * @param name نام. نام و نام خانوادگی به فارسی، دست‌کم سه حرف.
 * @param fatherName نام پدر. اختیاری؛ نام پدر به فارسی.
 */
export async function identitySimilarity(nationalCode: string, birthDate: string, name: string, fatherName: string, options: IdentitySimilarityOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/identity-similarity/',
    {
      "nationalCode": nationalCode,
      "birthDate": birthDate,
      "name": name,
      "fatherName": fatherName,
    },
    {

    },
    options,
  );
}
