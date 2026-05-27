const colors = ["Red", "Green", "Blue"];

// Vị trí của "Green" là 1. Xóa 1 phần tử và chèn thêm "Yellow", "Pink"
colors.splice(1, 1, "Yellow", "Pink");

// Xuất mảng cuối cùng
console.log("Mảng colors sau khi thay đổi:", colors);
// Output: ["Red", "Yellow", "Pink", "Blue"]