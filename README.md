# SDK احرازینو برای TypeScript و Node.js

کتابخانهٔ احرازینو برای فراخوان وب‌سرویس‌های استعلام از TypeScript و Node.js: هویتی، بانکی، چک، شرکت‌ها، خودرو، قبوض و پیامک. هر سرویس یک تابع است و خروجی همهٔ تابع‌ها یک شکل دارد.

- مستندات کامل API، کدهای خطا و هزینهٔ هر پاسخ: https://ehrazino.com/api/docs/
- تعرفهٔ هر فراخوان: https://ehrazino.com/api/pricing/
- ساخت حساب و کلید API: https://ehrazino.com/api/

> 🔴 **فقط سمت سرور.** کلید API را هرگز در مرورگر، اپ موبایل یا مخزن گیت نگذارید؛ هر کسی که کلید را داشته باشد، از موجودی شما استعلام می‌گیرد.

## پیش‌نیاز

Node.js ۱۸ به بعد (fetch داخلی). بی هیچ وابستگی.

## نصب

```bash
npm install github:ehrazino/typescript-sdk
```

## تنظیم

```ts
import { config } from 'ehrazino';

config.apiKey = 'کلید از پنل کسب‌وکار'; // یا متغیر محیطی EHRAZINO_API_KEY
config.timeoutSeconds = 30;
```

## نمونه

```ts
import { shahkar } from 'ehrazino';

const result = await shahkar('0013542419', '09120000000');

if (result.success) {
  console.log(result.data?.matched ? 'تطابق دارد' : 'تطابق ندارد');
} else {
  console.log(result.code, result.message);
}
```

## شکل خروجی

هیچ تابعی استثنا نمی‌اندازد. خطای شبکه و خطای API هم همین شکل را دارند:

| فیلد | معنا |
|---|---|
| success | پاسخ موفق بود یا نه |
| code | `ok`، یا کد خطای API مثل `not_found` و `insufficient_funds`، یا `network_error` و `invalid_response` برای خطای راه |
| message | پیام فارسی خطا؛ برای پاسخ موفق خالی |
| data | پاسخ سرویس؛ برای پاسخ ناموفق، شیء خطا با جزئیات فیلدها |
| billing | مبلغ کسرشده (`amountRial`) و موجودی باقی‌مانده (`balanceRial`) به ریال؛ نبودنش یعنی مبلغی کسر نشد |
| request_id | شناسهٔ فراخوان، برای پیگیری در پشتیبانی |
| http_status | کد HTTP؛ صفر یعنی پاسخی نیامد |

در TypeScript نام‌ها camelCase‌اند: `requestId`، `httpStatus`. ورودی‌های اختیاری در شیء آخر می‌آیند. هیچ تابعی reject نمی‌شود.

کدام پاسخ‌ها هزینه دارند: https://ehrazino.com/api/docs/#errors

## سرویس‌های دومرحله‌ای (پیامک)

بار اول بی کد فراخوان کنید تا پیامک برود؛ پاسخ `verification_id` دارد. بار دوم همان ورودی را به‌علاوهٔ کدی که کاربر گرفته و همان `verification_id` بفرستید. هزینه فقط هنگام ارسال پیامک کسر می‌شود.

```ts
import { smsOtp } from 'ehrazino';

const step1 = await smsOtp('09120000000');
const verificationId = String(step1.data?.verification_id);

// کاربر کد را وارد کرد:
const step2 = await smsOtp('09120000000', { otp: codeFromUser, verificationId });
const verified = step2.success && step2.data?.verified === true;
```

## سرویس‌های فایل‌دار

تصویر یا ویدیو را با مسیر فایل روی دیسک بدهید؛ SDK خودش آن را به‌صورت multipart می‌فرستد.

```ts
import { nationalCardOcr } from 'ehrazino';

// مسیر فایل، Blob یا Uint8Array
const result = await nationalCardOcr('/path/to/front.jpg', { back: '/path/to/back.jpg' });
```

## تکرار امن

اگر مهلت فراخوان تمام شد و نمی‌دانید پاسخ رسید یا نه، همان فراخوان را با همان کلید تکرار بفرستید. تا ۲۴ ساعت، همان پاسخ اول برمی‌گردد، بی استعلام و کسر دوباره.

```ts
const result = await shahkar('0013542419', '09120000000', { idempotencyKey: crypto.randomUUID() });
```

## موجودی

```ts
import { balance } from 'ehrazino';

const result = await balance();
```

## فهرست سرویس‌ها

نسخهٔ 1.0.0، 75 سرویس. هر سرویس فقط وقتی کار می‌کند که برای حساب شما فعال باشد؛ وگرنه `service_not_granted` برمی‌گردد.

| سرویس | تابع | ورودی اجباری | ورودی اختیاری |
|---|---|---|---|
| تطابق شماره حساب و نام | `accountNameMatch` | `bank`، `bankAccount`، `name` | - |
| تطابق کد ملی و شماره حساب | `accountNationalIdMatch` | `nationalCode`، `birthDate`، `bank`، `bankAccount` | - |
| تبدیل حساب به شبا | `accountToIban` | `bankAccount`، `bank` | - |
| استعلام تسهیلات فعال بانکی | `activeLoans` | `nationalCode` | - |
| استعلام پلاک‌های فعال | `activePlates` | `nationalCode`، `mobile` | - |
| تبدیل کد پستی به آدرس | `addressLookup` | `postalCode` | - |
| استعلام قبض برق | `billElectricity` | `billId` | - |
| استعلام قبض گاز | `billGas` | `billId` | - |
| استعلام قبض ایرانسل | `billIrancell` | `mobile` | - |
| استعلام قبض تلفن ثابت | `billLandline` | `phoneNumber` | - |
| استعلام قبض همراه اول | `billMci` | `mobile` | - |
| استعلام قبض رایتل | `billRightel` | `mobile` | - |
| استعلام قبض آب | `billWater` | `billId` | - |
| اعضای هیئت‌مدیره | `boardMembers` | `companyNationalId` | - |
| تاریخچه هیئت‌مدیره | `boardMembersHistory` | `companyNationalId` | - |
| استعلام چک برگشتی | `bouncedCheck` | `nationalCode` | `nationalityType` |
| استعلام اعتبار مجوز کسب‌وکار | `businessLicense` | `trackingCode` | - |
| استعلام نام صاحب کارت | `cardInquiry` | `cardNumber` | - |
| تطابق کارت و موبایل | `cardMobileMatch` | `cardNumber`، `mobile` | - |
| تطابق کارت و نام | `cardNameMatch` | `cardNumber`، `name` | - |
| تطابق کد ملی و کارت | `cardNationalIdMatch` | `nationalCode`، `birthDate`، `cardNumber` | - |
| تبدیل کارت به حساب | `cardToAccount` | `cardNumber` | - |
| تبدیل کارت به شبا | `cardToIban` | `cardNumber` | - |
| استعلام رنگ چک صیادی | `chequeColor` | `nationalCode` | - |
| تطبیق شناسه ملی شرکت با موبایل مدیرعامل | `companyCeoMobileMatch` | `companyNationalId`، `mobile` | - |
| استعلام اطلاعات شرکت | `companyInquiry` | `companyNationalId` | - |
| استعلام آگهی تغییرات شرکت | `companyNewspapers` | `companyNationalId` | - |
| استعلام صاحبان امضای مجاز شرکت | `companySignatories` | `companyNationalId` | - |
| استعلام وضعیت گواهینامه | `drivingLicense` | `nationalCode`، `mobile` | - |
| استعلام نمره منفی گواهینامه | `drivingLicenseScore` | `nationalCode`، `mobile`، `licenseNumber` | - |
| استعلام معافیت تحصیلی | `educationalExemption` | `nationalCode` | - |
| استعلام اینماد | `enamad` | `website` | - |
| احراز هویت تصویری | `faceVerification` | `nationalCode`، `birthDate`، `nationalCardSerial`، `face` | - |
| استعلام هویت اتباع خارجی | `foreignerIdentity` | `fida` | - |
| استعلام خودروی کشف‌شده | `foundCar` | `vin` | `agahiCaseNumber`، `kalantariCaseNumber` |
| استعلام موتورسیکلت کشف‌شده | `foundMotorcycle` | `vin` | `agahiCaseNumber`، `kalantariCaseNumber` |
| استعلام اطلاعات صنف | `guildInquiry` | `guildCode` | - |
| استعلام شماره شبا | `ibanInquiry` | `iban` | - |
| تطابق شبا و نام | `ibanNameMatch` | `iban`، `name` | - |
| تطابق کد ملی و شبا | `ibanNationalIdMatch` | `nationalCode`، `birthDate`، `iban` | - |
| تطابق کد ملی و شبا بدون تاریخ تولد | `ibanNationalIdMatchLite` | `nationalCode`، `iban` | - |
| تطابق درصدی اطلاعات هویتی | `identitySimilarity` | `nationalCode`، `birthDate`، `name`، `fatherName` | - |
| احراز هویت ویدئویی | `liveness` | `nationalCode`، `birthDate`، `nationalCardSerial`، `line`، `video` | - |
| استعلام نظام پزشکی | `medicalLicense` | `medicalCode` | - |
| استعلام وضعیت نظام وظیفه | `militaryService` | `nationalCode` | - |
| OCR کارت ملی | `nationalCardOcr` | `front` | `back` |
| استعلام اطلاعات هویتی | `nationalIdInquiry` | `nationalCode`، `birthDate` | - |
| احراز هویت یکپارچه | `onlineAuthentication` | `nationalCode`، `mobile`، `birthDate` | `otp` |
| استعلام گذرنامه عادی و زیارتی | `passportDetails` | `nationalCode` | - |
| استعلام گذرنامه عادی و زیارتی با تأیید صاحب آن (دومرحله‌ای) | `passportDetailsConsent` | `nationalCode`، `mobile` | `otp`، `verificationId` |
| تصویر صفحهٔ اول گذرنامه (دومرحله‌ای) | `passportImage` | `nationalCode`، `mobile` | `otp`، `verificationId` |
| استعلام نام لاتین گذرنامه (دومرحله‌ای) | `passportLatin` | `nationalCode`، `mobile` | `otp`، `verificationId` |
| استعلام وضعیت گذرنامه | `passportStatus` | `nationalCode`، `mobile` | - |
| تبدیل فارسی به فینگلیش | `persianToFinglish` | `persianText` | - |
| استعلام تاریخچه پلاک | `plateHistory` | `plate`، `nationalCode` | - |
| مختصات جغرافیایی کد پستی | `postalCodeGeo` | `postalCode` | - |
| رهگیری مرسوله پستی | `postalTracking` | `trackingCode` | - |
| استعلام کد ثنا | `sanaInquiry` | `nationalCode`، `mobile` | - |
| زنجیره انتقالات چک صیادی | `sayadChain` | `sayadId`، `nationalCode` | `chequeType` |
| استعلام چک صیادی | `sayadCheck` | `sayadId` | - |
| OCR چک صیادی | `sayadChequeOcr` | `image` | - |
| استعلام شاهکار | `shahkar` | `nationalCode`، `mobile` | - |
| شاهکار با تأیید پیامکی (دومرحله‌ای) | `shahkarSmsVerified` | `nationalCode`، `mobile` | `otp`، `verificationId` |
| ارسال کد تأیید پیامکی | `smsCode` | `mobile`، `code` | `brand` |
| کد یکبارمصرف پیامکی (دومرحله‌ای) | `smsOtp` | `mobile` | `otp`، `verificationId` |
| استعلام پرونده مالیاتی | `taxRecords` | `nationalCode` | - |
| استعلام معاینه فنی خودرو | `technicalInspection` | `plate` | - |
| استعلام کارت و سند خودرو | `vehicleCards` | `plate`، `nationalCode` | - |
| استعلام خلافی خودرو | `vehicleFines` | `plate`، `nationalCode`، `mobile` | - |
| خلافی خودرو با جزئیات | `vehicleFinesDetails` | `plate`، `nationalCode`، `mobile` | - |
| استعلام سوابق خودرو پیش از خرید (دومرحله‌ای) | `vehicleHistory` | `nationalCode`، `ownerNationalCode` | `bookletNumber`، `barcode`، `otp`، `verificationId` |
| استعلام دوبارهٔ سوابق خودرو (دومرحله‌ای) | `vehicleHistoryRepeat` | `historyTrackingCode` | `otp`، `verificationId` |
| استعلام مشخصات خودرو | `vehicleInfo` | `plate`، `nationalCode` | - |
| احراز مالکیت خودرو (دومرحله‌ای) | `vehicleOwnerVerification` | `nationalCode` | `cardNo`، `certificateNo`، `otp`، `verificationId` |
| استعلام عکس تخلف خودرو | `vehicleViolationPhoto` | `plate`، `nationalCode`، `mobile`، `serialNo` | - |

## مجوز

MIT. این مخزن از روی سند OpenAPI احرازینو ساخته می‌شود؛ برای گزارش اشکال یا پیشنهاد، issue باز کنید یا از پنل کسب‌وکار تیکت بفرستید.
