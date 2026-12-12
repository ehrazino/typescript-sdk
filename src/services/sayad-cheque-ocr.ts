// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface SayadChequeOcrOptions extends RequestOptions {

}

/**
 * OCR چک صیادی
 *
 * POST /api/v1/sayad-cheque-ocr/ (multipart)
 * @param image تصویر چک. فایل JPEG، PNG یا WebP، حداکثر ۵۰۰۰ کیلوبایت.
 */
export async function sayadChequeOcr(image: FileInput, options: SayadChequeOcrOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/sayad-cheque-ocr/',
    {

    },
    {
      "image": image,
    },
    options,
  );
}
