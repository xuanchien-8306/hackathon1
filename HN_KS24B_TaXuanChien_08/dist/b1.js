"use strict";
class Member {
    static count = 1;
    memberId;
    name;
    contact;
    borrowedItems = [];
    constructor(name, contact) {
        this.memberId = Member.count++;
        this.name = name;
        this.contact = contact;
    }
    getDetails() {
        console.log("------------------");
        return `MemberId: ${this.memberId}\nName: ${this.name}\nContact: ${this.contact}\nBorrowedItems: ${this.borrowedItems}`;
    }
}
class LibraryItem {
    static count = 1;
    id;
    title;
    isAvailable;
    constructor(title, isAvailable) {
        this.id = LibraryItem.count++;
        this.title = title;
        this.isAvailable = isAvailable;
    }
    borrowItem() {
        return this.isAvailable = false;
    }
    returnItem() {
        return this.isAvailable = true;
    }
}
class Book extends LibraryItem {
    author;
    constructor(title, isAvailable, author) {
        super(title, isAvailable);
        this.author = author;
    }
    // Thời gian mượn tiêu chuẩn: 30 ngày.
    getLoanPeriod() {
        return 30;
    }
    // Phí phạt trả muộn: 10,000 VND/ngày.
    calculateLateFee(daysOverdue) {
        return 10;
    }
    getItemType() {
        return `Loại tài liệu: ${this.title}`;
    }
}
class Manazine extends LibraryItem {
    issueNumber;
    constructor(title, isAvailable, issueNumber) {
        super(title, isAvailable);
        this.issueNumber = issueNumber;
    }
    getLoanPeriod() {
        return 7;
    }
    // Phí phạt trả muộn: 5,000 VND/ngày.
    calculateLateFee(daysOverdue) {
        return 5;
    }
    getItemType() {
        return `Loại tài liệu: ${this.title}`;
    }
}
class Loan {
    static count = 1;
    loanId;
    member;
    item;
    dueDate;
    isReturned;
    constructor(member, item, dueDate, isReturned) {
        this.loanId = Loan.count++;
        this.member = member;
        this.item = item;
        this.dueDate = dueDate;
        this.isReturned = isReturned;
    }
    getDetails() {
        return `Mã lượt mượn: ${this.loanId}\Thành viên: ${this.member}\Tài liệu: ${this.item}\nNgày hết hạn: ${this.dueDate}\nTrạng thái: ${this.isReturned}`;
    }
}
class Library {
    items = [];
    members = [];
    loans = [];
    addItem(item) {
        this.items.push(item);
    }
    addMember(name, contact) {
        let member1 = new Member(name, contact);
        this.members.push(member1);
    }
    // borrowItem(memberId: number, itemId: number): Loan | null{
    // }
    // returnItem(itemId: number): number{
    // }
    listAvailableItems() {
        if (this.items.length === 0) {
            console.log("Không có tài liệu nào");
        }
        else {
            const item = this.items.filter((item) => console.log(this.items));
        }
    }
    listMemberLoans(memberId) {
    }
    // calculateTotalLateFees(): number{
    // }
    getItemTypeCount() {
    }
}
const library = new Library;
let choice;
do {
    console.log("\n----------MENU-----------");
    console.log("1. Thêm thành viên mới.");
    console.log("2. Thêm tài liệu mới (cho chọn loại: Sách, Tạp chí).");
    console.log("3. Mượn tài liệu (chọn thành viên, chọn tài liệu).");
    console.log("4. Trả tài liệu (hiển thị phí phạt nếu có).");
    console.log("5. Hiển thị danh sách tài liệu có sẵn (sử dụng filter).");
    console.log("6. Hiển thị danh sách tài liệu đang mượn của một thành viên (sử dụng filter).");
    console.log("7. Tính và hiển thị tổng phí phạt đã thu (sử dụng reduce). ");
    console.log("8. Thống kê số lượng từng loại tài liệu (sử dụng reduce hoặc map). ");
    console.log("9. Cập nhật tiêu đề một tài liệu (sử dụng findIndex). ");
    console.log("10. Tìm kiếm thành viên hoặc tài liệu theo ID (sử dụng hàm generic đã tạo).");
    console.log("11. Thoát chương trình");
    choice = Number(prompt("Lựa chọn của bạn: "));
    switch (choice) {
        case 1:
            console.log("Thêm thành viên: ");
            let name = prompt("Nhập tên khách hàng: ");
            let contact = prompt("Nhập thông tin liên hệ(email/sdt): ");
            if (typeof name === "string" && typeof contact === "string") {
                library.addMember(name, contact);
                console.log("Thêm thành viên thành công");
            }
            else {
                console.log("Lỗi");
            }
            break;
        case 2:
            // console.log("Thêm tài liệu: ");
            // let type = prompt("Loại sản phẩm( 1: Sách, 2: Tạp chí )");
            // if(type === "1"){
            //     let inputName = prompt("Nhập tên tiêu đề: ");
            //     let inputTrangthai = prompt("Nhập trạng thái mượn: ");
            //     let inputSoky = prompt("Nhập số kỳ phát hành: ");
            //     if(typeof inputName === "string" && typeof inputTrangthai === "boolean" && typeof inputTrangthai === "number"){
            //         library.addItem(new Manazine(inputName, inputTrangthai, inputSoky));
            //     }
            // }else{
            // }
            break;
        case 3:
            break;
        case 4:
            break;
        case 5:
            break;
        case 6:
            break;
        case 7:
            break;
        case 8:
            break;
        case 9:
            break;
        case 10:
            break;
        case 11:
            console.log("Thoát chương trình");
            break;
        default:
            console.log("Lựa chọn không hợp lệ");
    }
} while (choice != 11);
