// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

import { request, type EhrazinoResult, type FileInput, type RequestOptions } from '../core.js';

export interface TechnicalInspectionOptions extends RequestOptions {

}

/**
 * استعلام معاینه فنی خودرو
 *
 * POST /api/v1/technical-inspection/
 * @param plate 
 */
export async function technicalInspection(plate: { left2: string; letter: string; right3: string; iran2: string }, options: TechnicalInspectionOptions = {}): Promise<EhrazinoResult> {
  return request(
    'POST',
    '/api/v1/technical-inspection/',
    {
      "plate": plate,
    },
    {

    },
    options,
  );
}
