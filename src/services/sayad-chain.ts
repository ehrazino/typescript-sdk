// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface SayadChainOptions extends RequestOptions {
  /** نوع چک. اگر نفرستید، 1. */
  chequeType?: string;
}

/**
 * زنجیره انتقالات چک صیادی
 *
 * POST /api/v1/sayad-chain/
 * @param sayadId شناسهٔ صیاد. شانزده رقم.
 * @param nationalCode کد ملی یا شناسهٔ ملی صادرکنندهٔ چک. شخص حقیقی: کد ملی ده‌رقمی. شخص حقوقی: شناسهٔ ملی یازده‌رقمی شرکت.
 */
export async function sayadChain(sayadId: string, nationalCode: string, options: SayadChainOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/sayad-chain/',
    {
      "sayadId": sayadId,
      "nationalCode": nationalCode,
      "chequeType": options.chequeType,
    },
    {

    },
    options,
  );
}
