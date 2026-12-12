// این فایل را generate-sdks.ts ساخته است؛ دستی ویرایش نکنید.

/**
 * تنظیمات. یا با متغیر محیطی EHRAZINO_API_KEY، یا پیش از فراخوان:
 * `config.apiKey = '…'`. کلید را در گیت نگذارید.
 *
 * 🔴 فقط سمت سرور (Node.js). کلید API در مرورگر یا اپ موبایل یعنی هر کسی
 * با آن از موجودی شما استعلام می‌گیرد.
 */
export const config = {
  apiKey: process.env['EHRAZINO_API_KEY'] ?? '',
  timeoutSeconds: 30,
  baseUrl: 'https://ehrazino.com',
};

export const SDK_VERSION = '1.0.0';
