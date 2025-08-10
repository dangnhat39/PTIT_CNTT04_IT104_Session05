var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    Book.prototype.getInfo = function () {
        return "".concat(this.title, " - ").concat(this.author);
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
    return Library;
}());
var book1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
var book2 = new Book("Harry Potter", "J.K. Rowling");
var book3 = new Book("Sherlock Holmes", "Arthur Conan Doyle");
var book4 = new Book("Chí Phèo", "Nam Cao");
var book5 = new Book("Lão Hạc", "Nam Cao");
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.viewBooks();
