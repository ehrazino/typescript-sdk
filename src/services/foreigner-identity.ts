// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface ForeignerIdentityOptions extends RequestOptions {

}

/**
 * استعلام هویت اتباع خارجی
 *
 * POST /api/v1/foreigner-identity/
 * @param fida شناسهٔ فیدا. ده تا شانزده رقم.
 */
export async function foreignerIdentity(fida: string, options: ForeignerIdentityOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/foreigner-identity/',
    {
      "fida": fida,
    },
    {

    },
    options,
  );
}
