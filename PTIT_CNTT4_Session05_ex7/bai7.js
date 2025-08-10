var Book = /** @class */ (function () {
    function Book(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    Book.prototype.getId = function () {
        return this.id;
    };
    Book.prototype.setInfo = function (title, author) {
        this.title = title;
        this.author = author;
    };
    Book.prototype.getInfo = function () {
        return "".concat(this.id, " - ").concat(this.title, " - ").concat(this.author);
    };
    return Book;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.viewBooks = function () {
        console.log("Danh sách sách trong thư viện:");
        for (var _i = 0, _a = this.books; _i < _a.length; _i++) {
            var book = _a[_i];
            console.log(book.getInfo());
        }
    };
    Library.prototype.updateBookById = function (id, newTitle, newAuthor) {
        for (var _i = 0, _a = this.books; _i < _a.length; _i++) {
            var book = _a[_i];
            if (book.getId() === id) {
                book.setInfo(newTitle, newAuthor);
                console.log("S\u00E1ch c\u00F3 ID ".concat(id, " \u0111\u00E3 \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt."));
                return;
            }
        }
        console.log("Kh\u00F4ng t\u00ECm th\u1EA5y s\u00E1ch c\u00F3 ID ".concat(id, "."));
    };
    return Library;
}());
var book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
var book2 = new Book(2, "Harry Potter", "J.K. Rowling");
var book3 = new Book(3, "Sherlock Holmes", "Arthur Conan Doyle");
var book4 = new Book(4, "Chí Phèo", "Nam Cao");
var book5 = new Book(5, "Lão Hạc", "Nam Cao");
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.viewBooks();
console.log("\nCập nhật sách có ID = 3:");
library.updateBookById(3, "Sherlock Holmes: Tập Mới", "Arthur Conan Doyle");
console.log("\nDanh sách sau khi cập nhật:");
library.viewBooks();
