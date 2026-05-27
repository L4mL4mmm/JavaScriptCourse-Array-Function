const prices = [100, 200, 300, 400];

// 1. Tính tổng totalPrice bằng reduce
const totalPrice = prices.reduce((accumulator, currentPrice) => {
  return accumulator + currentPrice;
}, 0);

// 2. Tính thuế VAT (10%)
const vat = totalPrice * 0.1;

// 3. Tính tổng thanh toán cuối cùng
const totalPayment = totalPrice + vat;

console.log(`Tổng giá trị hàng hóa: ${totalPrice}`);
console.log(`Thuế VAT (10%): ${vat}`);
console.log(`-> Tổng thanh toán cuối cùng: ${totalPayment}`);
// Output: Tổng giá trị: 1000, VAT: 100, Tổng thanh toán: 1100