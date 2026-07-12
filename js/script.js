// 1. Logic Tính lương
function tinhLuong() {
    let luong = Number(document.getElementById("luong").value);
    let ngay = Number(document.getElementById("ngay").value);
    let tong = luong * ngay;
    document.getElementById("ketqua1").innerHTML = "Tổng lương: " + tong.toLocaleString('vi-VN') + " VNĐ";
}

// 2. Logic Tính trung bình
function tinhTrungBinh() {
    const inputs = document.querySelectorAll('.num-input');
    let sum = 0, count = 0;
    inputs.forEach(input => {
        if (input.value !== '') {
            sum += parseFloat(input.value);
            count++;
        }
    });
    const resultBox = document.getElementById('resultBox2');
    if (count > 0) {
        const average = sum / count;
        resultBox.innerHTML = `👉 Giá trị trung bình là: <strong class="text-danger">${average}</strong>`;
    } else {
        resultBox.innerHTML = `👉 <span class="text-danger">Vui lòng nhập ít nhất 1 số để tính.</span>`;
    }
}

// 3. Logic Quy đổi tiền
document.getElementById('convertBtn').addEventListener('click', function() {
    let usdValue = document.getElementById('usdInput').value;
    let resultBox = document.getElementById('resultBox3');
    const exchangeRate = 23500;
    if (usdValue === '' || isNaN(usdValue) || usdValue < 0) {
        resultBox.innerHTML = '👉 <span class="text-danger">Vui lòng nhập số tiền hợp lệ!</span>';
        return;
    }
    let vndValue = parseFloat(usdValue) * exchangeRate;
    let formattedValue = new Intl.NumberFormat('vi-VN').format(vndValue);
    resultBox.innerHTML = `👉 ${formattedValue} VND`;
});

// 4. Logic Diện tích & Chu vi HCN
function tinhToanHCN() {
    const chieuDai = parseFloat(document.getElementById('inputDai').value);
    const chieuRong = parseFloat(document.getElementById('inputRong').value);
    const ketQuaBox = document.getElementById('ketQuaBox4');

    if (isNaN(chieuDai) || isNaN(chieuRong)) {
        ketQuaBox.innerHTML = '👉 <span class="text-danger">Vui lòng nhập đầy đủ các số hợp lệ!</span>';
        return;
    }
    if (chieuDai < 0 || chieuRong < 0) {
        ketQuaBox.innerHTML = '👉 <span class="text-danger">Chiều dài và chiều rộng không được là số âm!</span>';
        return;
    }

    const dienTich = chieuDai * chieuRong;
    const chuVi = (chieuDai + chieuRong) * 2;
    ketQuaBox.innerHTML = `👉 <strong>Diện tích:</strong> ${dienTich}; <br> <strong>Chu vi:</strong> ${chuVi}`;
}

// 5. Logic Tính tổng 2 ký số
function calculateSum() {
    const inputElement = document.getElementById('numberInput');
    const resultElement = document.getElementById('resultDisplay5');
    const value = inputElement.value;

    if (!value) {
        resultElement.innerHTML = '<span class="text-danger">Vui lòng nhập một số!</span>';
        return;
    }

    const num = Math.abs(parseInt(value));
    if (num < 0 || num > 99) {
        resultElement.innerHTML = '<span class="text-danger">Vui lòng nhập đúng số có 2 chữ số!</span>';
        return;
    }

    const hangChuc = Math.floor(num / 10);
    const hangDonVi = num % 10;
    const tong = hangChuc + hangDonVi;
    resultElement.innerHTML = `<strong>${tong}</strong>`;
}