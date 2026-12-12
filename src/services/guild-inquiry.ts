// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface GuildInquiryOptions extends RequestOptions {

}

/**
 * استعلام اطلاعات صنف
 *
 * POST /api/v1/guild-inquiry/
 * @param guildCode شناسهٔ صنفی. ده رقم.
 */
export async function guildInquiry(guildCode: string, options: GuildInquiryOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/guild-inquiry/',
    {
      "guildCode": guildCode,
    },
    {

    },
    options,
  );
}
