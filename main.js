// 1. Hàm tính lương
function tinhLuong() {
    let luong = Number(document.getElementById("luong").value);
    let ngay = Number(document.getElementById("ngay").value);
    let tong = luong * ngay;

    let box = document.getElementById("ketquaLuong");
    box.style.display = "block";
    box.innerHTML = "👉 Tổng lương: <strong>" + tong.toLocaleString('vi-VN') + " VNĐ</strong>";
}

// 2. Hàm tính giá trị trung bình
function tinhTrungBinh() {
    const inputs = document.querySelectorAll('.num-input-tb');
    let sum = 0;
    let count = 0;

    inputs.forEach(input => {
        if (input.value !== '') {
            sum += parseFloat(input.value);
            count++;
        }
    });

    const resultBox = document.getElementById('resultBoxTB');
    if (count > 0) {
        const average = sum / count;
        resultBox.innerHTML = `👉 Giá trị trung bình là: <strong class="text-danger">${average}</strong>`;
    } else {
        resultBox.innerHTML = `👉 <span class="text-danger">Vui lòng nhập ít nhất 1 số để tính.</span>`;
    }
}

// 3. Hàm quy đổi tiền tệ
document.getElementById('btnConvertTien').addEventListener('click', function() {
    let usdAmount = parseFloat(document.getElementById('usdInput').value);
    const exchangeRate = 23500;
    
    if (!isNaN(usdAmount) && usdAmount > 0) {
        let vndResult = usdAmount * exchangeRate;
        let formattedVND = new Intl.NumberFormat('vn-VN').format(vndResult) + ' VNĐ';
        
        document.getElementById('vndOutput').innerText = formattedVND;
        document.getElementById('resultBoxTien').style.display = 'block';
    } else {
        alert("Vui lòng nhập số tiền USD hợp lệ!");
        document.getElementById('resultBoxTien').style.display = 'none';
    }
});

// 4. Hàm tính Hình chữ nhật (HCN)
function tinhToanHCN() {
    let strDai = document.getElementById('chieuDai').value;
    let strRong = document.getElementById('chieuRong').value;

    if (strDai === "" || strRong === "") {
        alert("Vui lòng nhập đầy đủ chiều dài và chiều rộng!");
        return;
    }

    try {
        let d = BigInt(strDai);
        let r = BigInt(strRong);

        if (d < 0n || r < 0n) {
            alert("Vui lòng nhập số dương!");
            return;
        }

        let dienTich = d * r;
        let chuVi = (d + r) * 2n;

        document.getElementById('dienTich').innerText = dienTich.toString();
        document.getElementById('chuVi').innerText = chuVi.toString();
        document.getElementById('ketQuaHCN').style.display = 'block';

    } catch (error) {
        alert("Vui lòng nhập số hợp lệ!");
    }
}

// 5. Hàm tính tổng ký số
function tinhTongKySo() {
    let so = parseInt(document.getElementById('soNhap').value);

    if (isNaN(so)) {
        alert("Vui lòng nhập một số hợp lệ!");
        return;
    }

    let hangDonVi = so % 10;
    let phanConLai = Math.floor(Math.abs(so) / 10); 
    
    if (so < 0) {
        phanConLai = -phanConLai;
    }

    let tong = phanConLai + hangDonVi;

    document.getElementById('ketQuaTong').innerText = tong;
    document.getElementById('ketQuaTongBox').style.display = 'block';
}

// === TỰ ĐỘNG CHẠY KHI TẢI TRANG ===
window.addEventListener('DOMContentLoaded', (event) => {
    // Tự động click quy đổi tiền
    document.getElementById('btnConvertTien').click();
    
    // Tự động tính Hình chữ nhật
    tinhToanHCN();
    
    // Tự động tính tổng ký số
    tinhTongKySo();
});