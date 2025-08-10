class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    public getId(): number {
        return this.id;
    }

    public getTitle(): string {
        return this.title;
    }

    public setInfo(title: string, author: string): void {
        this.title = title;
        this.author = author;
    }

    public getInfo(): string {
        return `${this.id} - ${this.title} - ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public viewBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        for (let book of this.books) {
            console.log(book.getInfo());
        }
    }

    public updateBookById(id: number, newTitle: string, newAuthor: string): void {
        for (let book of this.books) {
            if (book.getId() === id) {
                book.setInfo(newTitle, newAuthor);
                console.log(`Sách có ID ${id} đã được cập nhật.`);
                return;
            }
        }
        console.log(`Không tìm thấy sách có ID ${id}.`);
    }

    public searchBookByTitle(keyword: string): void {
        const results = this.books.filter(book =>
            book.getTitle().toLowerCase().includes(keyword.toLowerCase())
        );

        if (results.length > 0) {
            console.log(`Kết quả tìm kiếm với từ khóa "${keyword}":`);
            for (let book of results) {
                console.log(book.getInfo());
            }
        } else {
            console.log(`Không tìm thấy sách nào với từ khóa "${keyword}".`);
        }
    }
}

const book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const book2 = new Book(2, "Harry Potter", "J.K. Rowling");
const book3 = new Book(3, "Sherlock Holmes", "Arthur Conan Doyle");
const book4 = new Book(4, "Chí Phèo", "Nam Cao");
const book5 = new Book(5, "Lão Hạc", "Nam Cao");

const library = new Library();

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
