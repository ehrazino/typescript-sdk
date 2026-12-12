// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface MedicalLicenseOptions extends RequestOptions {

}

/**
 * استعلام نظام پزشکی
 *
 * POST /api/v1/medical-license/
 * @param medicalCode شمارهٔ نظام پزشکی. شمارهٔ نظام پزشکی، سه تا ده رقم.
 */
export async function medicalLicense(medicalCode: string, options: MedicalLicenseOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/medical-license/',
    {
      "medicalCode": medicalCode,
    },
    {

    },
    options,
  );
}
