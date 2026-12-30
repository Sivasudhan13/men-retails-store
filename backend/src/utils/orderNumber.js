import crypto from 'crypto';

export function generateOrderNumber() {
  const now = new Date();
  const datePart = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('');
  const randPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `WH-${datePart}-${randPart}`;
}
