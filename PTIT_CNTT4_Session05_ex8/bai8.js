var Book = /** @class */ (function () {
    function Book(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    Book.prototype.getId = function () {
        return this.id;
    };
    Book.prototype.getTitle = function () {
        return this.title;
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
    Library.prototype.searchBookByTitle = function (keyword) {
        var results = this.books.filter(function (book) {
            return book.getTitle().toLowerCase().includes(keyword.toLowerCase());
        });
        if (results.length > 0) {
            console.log("K\u1EBFt qu\u1EA3 t\u00ECm ki\u1EBFm v\u1EDBi t\u1EEB kh\u00F3a \"".concat(keyword, "\":"));
            for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
                var book = results_1[_i];
                console.log(book.getInfo());
            }
        }
        else {
            console.log("Kh\u00F4ng t\u00ECm th\u1EA5y s\u00E1ch n\u00E0o v\u1EDBi t\u1EEB kh\u00F3a \"".concat(keyword, "\"."));
        }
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
console.log("\nTìm kiếm sách có từ 'Harry':");
library.searchBookByTitle("Harry");
console.log("\nTìm kiếm sách có từ 'Nam':");
library.searchBookByTitle("Nam");
