// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface SayadCheckOptions extends RequestOptions {

}

/**
 * استعلام چک صیادی
 *
 * POST /api/v1/sayad-check/
 * @param sayadId شناسهٔ صیاد. شانزده رقم.
 */
export async function sayadCheck(sayadId: string, options: SayadCheckOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/sayad-check/',
    {
      "sayadId": sayadId,
    },
    {

    },
    options,
  );
}
