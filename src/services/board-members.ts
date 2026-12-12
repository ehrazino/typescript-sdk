// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BoardMembersOptions extends RequestOptions {

}

/**
 * اعضای هیئت‌مدیره
 *
 * POST /api/v1/board-members/
 * @param companyNationalId شناسهٔ ملی شخص حقوقی. یازده رقم.
 */
export async function boardMembers(companyNationalId: string, options: BoardMembersOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/board-members/',
    {
      "companyNationalId": companyNationalId,
    },
    {

    },
    options,
  );
}
