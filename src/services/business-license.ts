// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BusinessLicenseOptions extends RequestOptions {

}

/**
 * استعلام اعتبار مجوز کسب‌وکار
 *
 * POST /api/v1/business-license/
 * @param trackingCode کد رهگیری مجوز. چهار تا سی رقم، همان که روی مجوز آمده.
 */
export async function businessLicense(trackingCode: string, options: BusinessLicenseOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/business-license/',
    {
      "trackingCode": trackingCode,
    },
    {

    },
    options,
  );
}
