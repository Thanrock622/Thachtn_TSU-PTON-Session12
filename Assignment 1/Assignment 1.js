let a = Number(prompt("Nhập số a:"));
let b = Number(prompt("Nhập số b:"));

// Kiểm tra nếu b = 0 thì không thể chia
if (b === 0) {
    alert("Không thể chia cho 0");
} else if (a % b === 0) {
    alert(a + " chia hết cho " + b);
} else {
    alert(a + " khongo chia hết cho " + b);
}