// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface PersianToFinglishOptions extends RequestOptions {

}

/**
 * تبدیل فارسی به فینگلیش
 *
 * POST /api/v1/persian-to-finglish/
 * @param persianText متن فارسی. دو تا دویست نویسه.
 */
export async function persianToFinglish(persianText: string, options: PersianToFinglishOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/persian-to-finglish/',
    {
      "persianText": persianText,
    },
    {

    },
    options,
  );
}
