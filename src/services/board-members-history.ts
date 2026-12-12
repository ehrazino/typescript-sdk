// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface BoardMembersHistoryOptions extends RequestOptions {

}

/**
 * تاریخچه هیئت‌مدیره
 *
 * POST /api/v1/board-members-history/
 * @param companyNationalId شناسهٔ ملی شخص حقوقی. یازده رقم.
 */
export async function boardMembersHistory(companyNationalId: string, options: BoardMembersHistoryOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/board-members-history/',
    {
      "companyNationalId": companyNationalId,
    },
    {

    },
    options,
  );
}
