import sanpham from "./menusanpham.js";

function main() {
  let Sanpham = initData();

  let choose = -1;
  do {
    choose = Number(
      prompt(
        "---Quản lí sản phẩm ---\n" +
          "1. Hiển thị danh sách sản phẩm\n" +
          "2. Thêm mới sản phẩm\n" +
          "3. Chỉnh sửa sản phẩm\n" +
          "4. Xóa sản phẩm\n" +
          "-----------------------\n" +
          "=> Mời bạn chọn chức năng muốn sử dụng:\n" +
          "Hoặc bấm phím 0 để thoát chương trình!"
      )
    );
    switch (choose) {
      case 0:
        break;
      case 1:
        displaylist(Sanpham);
        break;
      case 2:
        alert("Chúc năng 2 đang cập nhật...");
        break;
      case 3:
        alert("Chúc năng 3 đang cập nhật...");
        break;
      case 4:
        alert("chức năng 4 đang cập nhật...");
      default:
        alert("chúc năng không họp lệ!");
        break;
    }
  } while (choose != 0);
}
main();

function initData() {
  let sanpham1 = new sanpham(1, "Xà Phòng", 65000, 1, 65000);
  let sanpham2 = new sanpham(2, "Dầu Gội", 100000, 3, 300000);
  let sanpham3 = new sanpham(3, "sũa tắm", 120000, 2, 240000);

  let sanphamlist = new Array();
  sanphamlist.push(sanpham1);
  sanphamlist.push(sanpham2);
  sanphamlist.push(sanpham3);

  return sanphamlist;
}

function displaylist(sanphamArray) {
    let result = "Danh sách sản phẩm:\n";
    for (let i = 0; i < sanphamArray,length; i++ ) {
        console.log(sanphamArray[i]);
        result += `Id: ${sanphamArray[i].id}, 
                   Name: ${sanphamArray[i].name}, 
                   Price: ${sanphamArray[i].price},
                   Quantity: ${sanphamArray[i].quantity},
                   Total: ${sanphamArray[i].total}\n`;
    }
let id = prompt("Nhập ID sản phẩm:");
let name = prompt("Nhập tên sản phẩm:");
let price = parseFloat(prompt("Nhập giá sản phẩm:"));
let quantity = parseInt(prompt("Nhập số lượng:"));



alert(result);
}
