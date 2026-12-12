// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface NationalCardOcrOptions extends RequestOptions {
  /** تصویر پشت کارت ملی. فایل JPEG، PNG یا WebP، حداکثر ۴۰۹۶ کیلوبایت. */
  back?: FileInput;
}

/**
 * OCR کارت ملی
 *
 * POST /api/v1/national-card-ocr/ (multipart)
 * @param front تصویر روی کارت ملی. فایل JPEG، PNG یا WebP، حداکثر ۴۰۹۶ کیلوبایت.
 */
export async function nationalCardOcr(front: FileInput, options: NationalCardOcrOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/national-card-ocr/',
    {

    },
    {
      "front": front,
      "back": options.back,
    },
    options,
  );
}
