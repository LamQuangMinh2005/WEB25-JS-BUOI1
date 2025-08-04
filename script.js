
function giaiPhuongTrinhBacNhat(a,b) {

    console.log(`Phuong trinh co dang: ${a}x + ${b}x = 0`);

    if(a == 0) {
        if(b == 0) {
            console.log('Phuong trinh vo so nghiem');
        }else{
            console.log('Phuong trinh vo nghiem');
        }
    }else{
        const result = -b/a;
        console.log(`Phuong trinh co 1 nghiem duy nhat: x = ${-b}/${a} = ${result}`);
    }

}

//giaiPhuongTrinhBacNhat(5,-10)


function giaiPhuongTrinhBacHai(a, b, c){
    console.log(`Phuong trinh co dang: ${a}x*${a}x + (${b}x) + (${c}) = 0`);

    if(a == 0){
        if(b == 0){
            if(c == 0){
                console.log('Phuong trinh vo so nghiem');
            }else{
                console.log('Phuong trinh vo nghiem');
            }
        }else{
            const result = -c / b;
            console.log(`Phuong trinh bac nhat, co 1 nghiem duy nhat: x = ${-c}/${b} = ${result}`);
        }
    }else{
        const Delta = b*b - 4*a*c;
        if(Delta < 0){
            console.log('Phuong trinh vo nghiem');
        }
        else{
            if(Delta == 0){
                let result = -b/(2*a);
                console.log(`Phuong trinh co nghiem kep: x1 = x2 = ${-b}/(2*${a}) = ${result}`);
            }
            else{
                if(Delta > 0){
                    let canDelta = Math.sqrt(Delta);
                    let result1 = (-b + canDelta)/(2*a);
                    let result2 = (-b - canDelta)/(2*a);
                    console.log(`Phuong trinh co 2 nghiem phan biet: x1 = (-${b} + ${canDelta}) / (2*${a}) = ${result1}`);
                    console.log(`Phuong trinh co 2 nghiem phan biet: x2 = (-${b} - ${canDelta}) / (2*${a}) = ${result2}`);
                }
            }
        }
    }
}

//giaiPhuongTrinhBacHai(1,-3,2)

//1
function kiemTraNamNhuan(nam){
    console.log(`Nam can kiem tra: ${nam}`);
    
    if(nam % 4 == 0){
        if(nam % 100 != 0){
            console.log(`${nam} la nam nhuan`);
        }else{
            if(nam % 400 == 0){
                console.log(`${nam} la nam nhuan`);
            }else{
                console.log(`${nam} khong phai nam nhuan`);
            }
        }
    }else{
        console.log(`${nam} khong phai nam nhuan`);
    }
}

//kiemTraNamNhuan(2025)

//2
function tinhNamCanChi(nam){
    let can = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỳ'];
    let chi = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tí', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'];

    let viTriCan = nam % 10;
    let viTriChi = nam % 12;

    let tenCan = can[viTriCan];
    let tenChi = chi[viTriChi];

    console.log(`Năm ${nam} là năm ${tenCan} ${tenChi}`);
}

//tinhNamCanChi(2005)

//3
function inThuTrongTuan(ngay, thang, nam){
    
    let date = new Date(nam, thang - 1, ngay);

    let thu = date.getDay(); 

    let tenThu = "";

    if(thu == 0){
        tenThu = "Chủ Nhật";
    }else if(thu == 1){
        tenThu = "Thứ Hai";
    }else if(thu == 2){
        tenThu = "Thứ Ba";
    }else if(thu == 3){
        tenThu = "Thứ Tư";
    }else if(thu == 4){
        tenThu = "Thứ Năm";
    }else if(thu == 5){
        tenThu = "Thứ Sáu";
    }else if(thu == 6){
        tenThu = "Thứ Bảy";
    }

    console.log(`Ngày ${ngay}/${thang}/${nam} là ${tenThu}`);
}

//inThuTrongTuan(2,11,2005)

//4
function timUCLN(a, b){
    console.log(`Tim UCLN cua ${a} va ${b}`);

    while(b != 0){
        let temp = b;
        b = a % b;
        a = temp;
    }

    console.log(`UCLN la: ${a}`);
    return a;
}

//timUCLN(18,42)

//5
function timBCNN(a,b){
    console.log(`Tim BCNN cua ${a} va ${b}`);

    let ucnn = timUCLN(a,b);
    let bcnn = (a*b)/ucnn;

    console.log(`BCNN la; ${bcnn}`);
}

//timBCNN(8,30)

//6
function laSoNguyenTo(n){
    if(n < 2){
        return false;
    }

    for(let i = 2; i <= Math.sqrt(n); i++){
        if(n % i == 0){
            return false;
        }
    }

    return true;
}


function inDaySoNguyenTo(n){
    console.log(`In ${n} so nguyen to dau tien:`);

    let dem = 0;
    let so = 2;

    while(dem < n){
        if(laSoNguyenTo(so)){
            console.log(so);
            dem++;
        }
        so++;
    }
}

//inDaySoNguyenTo(5)


    

