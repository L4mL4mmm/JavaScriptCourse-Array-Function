// Khởi tạo mảng lưu trữ danh sách công việc
const tasks = [];

// Hàm thêm công việc mới
function addTask(title) {
  if (title && title.trim() !== "") {
    tasks.push(title.trim());
    console.log(`✔️ Đã thêm công việc: "${title}"`);
  } else {
    console.log("❌ Tên công việc không hợp lệ!");
  }
}

// Hàm xóa công việc theo index
function removeTask(index) {
  // Kiểm tra index hợp lệ nằm trong phạm vi mảng
  if (index >= 0 && index < tasks.length) {
    const removed = tasks.splice(index, 1);
    console.log(`🗑️ Đã xóa công việc: "${removed[0]}"`);
  } else {
    console.log("❌ Vị trí cần xóa không tồn tại!");
  }
}

// Hàm hiển thị danh sách công việc kèm số thứ tự (index + 1)
function displayTasks() {
  console.log("\n--- 📋 DANH SÁCH CÔNG VIỆC HIỆN TẠI ---");
  if (tasks.length === 0) {
    console.log("Trống! Không có công việc nào cần làm.");
    return;
  }
  
  tasks.forEach((task, index) => {
    console.log(`${index + 1}. ${task}`);
  });
  console.log("---------------------------------------\n");
}

// --- CHẠY THỬ NGHIỆM HỆ THỐNG ---

addTask("Học cú pháp JavaScript cơ bản");
addTask("Làm bài tập Array & Function");
addTask("Luyện tập code sạch (Clean Code)");

displayTasks(); // Hiển thị cả 3 task vừa thêm

removeTask(1); // Xóa task ở index 1 ("Làm bài tập Array & Function")

displayTasks(); // Hiển thị lại để kiểm tra danh sách sau khi xóa