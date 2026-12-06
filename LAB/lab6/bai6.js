class Book {
  constructor(id, title, author, isAvailable = true) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.isAvailable = isAvailable;
    this.borrower = null;
    this.borrowedAt = null;
  }

  borrow(borrowerName) {
    if (!this.isAvailable) {
      return { ok: false, message: `Sách "${this.title}" hiện đang được mượn bởi ${this.borrower}.` };
    }
    this.isAvailable = false;
    this.borrower = borrowerName;
    this.borrowedAt = new Date().toLocaleDateString("vi-VN");
    return { ok: true, message: `${borrowerName} đã mượn "${this.title}" thành công.` };
  }

  returnBook() {
    if (this.isAvailable) {
      return { ok: false, message: `Sách "${this.title}" đã có sẵn trong thư viện.` };
    }
    const previousBorrower = this.borrower;
    this.isAvailable = true;
    this.borrower = null;
    this.borrowedAt = null;
    return { ok: true, message: `${previousBorrower} đã trả sách "${this.title}".` };
  }
}

class Library {
  constructor(name) {
    this.name = name;
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  getAvailableBooks() {
    return this.books.filter((book) => book.isAvailable);
  }

  findByTitle(keyword) {
    const q = keyword.toLowerCase().trim();
    return this.books.filter((book) => book.title.toLowerCase().includes(q));
  }
}

const lib = new Library("Thư viện FPT");
const b1 = new Book("B01", "Lập trình JavaScript cơ bản", "Nguyễn Văn B");
const b2 = new Book("B02", "Cấu trúc dữ liệu và giải thuật", "Trần Thị C");
lib.addBook(b1);
lib.addBook(b2);

console.log(b1.borrow("Lê Minh"));
console.log(b1.borrow("Phạm Hoa"));
console.log(lib.getAvailableBooks());
console.log(b1.returnBook());