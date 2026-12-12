// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface EnamadOptions extends RequestOptions {

}

/**
 * استعلام اینماد
 *
 * POST /api/v1/enamad/
 * @param website نشانی وبگاه. نام دامنه، مثل example.com؛ https:// و www. خودکار حذف می‌شوند.
 */
export async function enamad(website: string, options: EnamadOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/enamad/',
    {
      "website": website,
    },
    {

    },
    options,
  );
}
