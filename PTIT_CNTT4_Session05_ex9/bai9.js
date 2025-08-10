var Book = /** @class */ (function () {
    function Book(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    Book.prototype.getId = function () {
        return this.id;
    };
    Book.prototype.getTitle = function () {
        return this.title;
    };
    Book.prototype.setTitle = function (title) {
        this.title = title;
    };
    Book.prototype.getAuthor = function () {
        return this.author;
    };
    Book.prototype.setAuthor = function (author) {
        this.author = author;
    };
    Book.prototype.getYear = function () {
        return this.year;
    };
    Book.prototype.setYear = function (year) {
        this.year = year;
    };
    Book.prototype.getInfo = function () {
        return "".concat(this.id, " - ").concat(this.title, " - ").concat(this.author, " - ").concat(this.year);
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
    Library.prototype.deleteBookById = function (id) {
        var initialLength = this.books.length;
        this.books = this.books.filter(function (book) { return book.getId() !== id; });
        if (this.books.length < initialLength) {
            console.log("S\u00E1ch c\u00F3 ID ".concat(id, " \u0111\u00E3 b\u1ECB x\u00F3a."));
        }
        else {
            console.log("Kh\u00F4ng t\u00ECm th\u1EA5y s\u00E1ch c\u00F3 ID ".concat(id, "."));
        }
    };
    Library.prototype.updateBookById = function (id, newTitle, newAuthor, newYear) {
        for (var _i = 0, _a = this.books; _i < _a.length; _i++) {
            var book = _a[_i];
            if (book.getId() === id) {
                book.setTitle(newTitle);
                book.setAuthor(newAuthor);
                book.setYear(newYear);
                console.log("S\u00E1ch c\u00F3 ID ".concat(id, " \u0111\u00E3 \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt."));
                return;
            }
        }
        console.log("Kh\u00F4ng t\u00ECm th\u1EA5y s\u00E1ch c\u00F3 ID ".concat(id, "."));
    };
    return Library;
}());
var book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941);
var book2 = new Book(2, "Harry Potter", "J.K. Rowling", 1997);
var book3 = new Book(3, "Sherlock Holmes", "Arthur Conan Doyle", 1892);
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.viewBooks();
console.log("\nCập nhật sách ID = 2:");
library.updateBookById(2, "Harry Potter và Chiếc Cốc Lửa", "J.K. Rowling", 2000);
library.viewBooks();
console.log("\nXóa sách ID = 1:");
library.deleteBookById(1);
library.viewBooks();
