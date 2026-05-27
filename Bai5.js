const numbers = [10, 25, 47, 88, 32, 14];

function checkNumber(searchValue) {
  const index = numbers.indexOf(searchValue);
  
  if (index !== -1) {
    console.log(`Tìm thấy ${searchValue} tại vị trí index: ${index}`);
  } else {
    console.log("Not found");
  }
}

// Chạy thử nghiệm
checkNumber(47); // Output: Tìm thấy 47 tại vị trí index: 2
checkNumber(99); // Output: Not found