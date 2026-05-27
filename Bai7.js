const scores = [1, 2, 3, 4, 5];

// 1. Sử dụng forEach() để in ra bình phương
console.log("--- Bình phương từng phần tử (forEach) ---");
scores.forEach((score) => {
  console.log(`${score} bình phương là: ${score * score}`);
});

// 2. Sử dụng map() để tạo mảng mới gấp đôi giá trị
const doubledScores = scores.map((score) => score * 2);

console.log("Mảng doubledScores gốc ban đầu:", scores);
console.log("Mảng doubledScores mới (gấp đôi):", doubledScores);
// Output: [2, 4, 6, 8, 10]