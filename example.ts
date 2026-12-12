// نمونه: npm install && npm run example (کلید در متغیر محیطی EHRAZINO_API_KEY)
import { shahkar } from './src/index.js';

const result = await shahkar('0013542419', '09120000000');

if (result.success) {
  console.log(result.data?.['matched'] ? 'تطابق دارد' : 'تطابق ندارد');
} else {
  console.log('خطا:', result.code, result.message);
}
if (result.billing) console.log('کسر شد:', result.billing.amountRial, 'ریال');
