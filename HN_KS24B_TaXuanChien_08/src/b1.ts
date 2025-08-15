class Member{
    static count = 1;
    memberId: number;
    name: string;
    contact: string;
    borrowedItems: Library[] = [];
    constructor(name: string, contact: string){
        this.memberId = Member.count++;
        this.name = name;
        this.contact = contact;
    }
    getDetails():string{
        console.log("------------------");
        return `MemberId: ${this.memberId}\nName: ${this.name}\nContact: ${this.contact}\nBorrowedItems: ${this.borrowedItems}`
    }
}   

abstract class LibraryItem{
    static count = 1;
    id: number;
    title: string;
    isAvailable: boolean;
    constructor(title: string,isAvailable: boolean){
        this.id = LibraryItem.count++;
        this.title = title;
        this.isAvailable = isAvailable;
    }

    borrowItem(): boolean{
        return this.isAvailable = false;
    }
    returnItem(): boolean{
        return this.isAvailable = true;
    } 
    abstract calculateLateFee(daysOverdue: number): number;
    abstract getLoanPeriod(): number;
    abstract getItemType(): string;
}

class Book extends LibraryItem{
    author: string;
    constructor(title: string,isAvailable: boolean, author: string){
        super(title, isAvailable);
        this.author = author;
    }
    // Thời gian mượn tiêu chuẩn: 30 ngày.
    getLoanPeriod(): number {
        return 30;
    }
    // Phí phạt trả muộn: 10,000 VND/ngày.
    calculateLateFee(daysOverdue: number): number {
        return 10;
    }
    getItemType(): string {
        return `Loại tài liệu: ${this.title}`
    }
}

class Manazine extends LibraryItem{
    issueNumber: number;
    constructor(title: string,isAvailable: boolean, issueNumber: number){
        super(title, isAvailable);
        this.issueNumber = issueNumber;
    }
     getLoanPeriod(): number {
        return 7;
    }
    // Phí phạt trả muộn: 5,000 VND/ngày.
    calculateLateFee(daysOverdue: number): number {
        return 5;
    }
    getItemType(): string {
        return `Loại tài liệu: ${this.title}`
    }
}

class Loan{     // lượt mượn
    static count = 1;
    loanId: number;
    member: Member;
    item: LibraryItem;
    dueDate: Date;
    isReturned: boolean;
    constructor(member: Member, item: LibraryItem, dueDate: Date, isReturned: boolean){
        this.loanId = Loan.count++;
        this.member = member;
        this.item = item;
        this.dueDate = dueDate;
        this.isReturned = isReturned;
    }

    getDetails():string{
        return `Mã lượt mượn: ${this.loanId}\Thành viên: ${this.member}\Tài liệu: ${this.item}\nNgày hết hạn: ${this.dueDate}\nTrạng thái: ${this.isReturned}`
    }
}

class Library{
    items: LibraryItem[] = [];
    members: Member[] = [];
    loans: Loan[] = [];

    addItem(item: LibraryItem): void{
        this.items.push(item);
    }
    addMember(name: string, contact: string){
        let member1 = new Member(name, contact);
        this.members.push(member1);
    }

    // borrowItem(memberId: number, itemId: number): Loan | null{

    // }
    // returnItem(itemId: number): number{

    // }
    listAvailableItems(): void{
        if(this.items.length === 0){
            console.log("Không có tài liệu nào");
        }else{
            const item = this.items.filter((item) => console.log(this.items));
        }
    }
    listMemberLoans(memberId: number): void{

    }
    // calculateTotalLateFees(): number{

    // }
    getItemTypeCount(): void{

    }
}

const library = new Library;
let choice;
do{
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
    switch(choice){
        case 1:
            console.log("Thêm thành viên: ");
            let name= prompt("Nhập tên khách hàng: ")
            let contact = prompt("Nhập thông tin liên hệ(email/sdt): ")
            if(typeof name === "string" && typeof contact === "string"){
                library.addMember(name, contact);
                console.log("Thêm thành viên thành công");
            }else{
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
}while(choice != 11);