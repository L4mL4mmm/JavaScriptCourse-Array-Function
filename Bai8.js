const ages = [15, 20, 12, 18, 25, 30, 10];

// Viết hàm lấy ra các độ tuổi từ 18 trở lên sử dụng Arrow Function
const getAdults = (ageArray) => {
  return ageArray.filter((age) => age >= 18);
};

// Gọi hàm và in kết quả
const adults = getAdults(ages);
console.log("Danh sách độ tuổi từ 18 trở lên:", adults);
// Output: [20, 18, 25, 30]