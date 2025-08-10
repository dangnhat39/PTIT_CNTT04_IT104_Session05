class Book {
    private id: number;
    private title: string;
    private author: string;
    private year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }

    public getId(): number {
        return this.id;
    }

    public getTitle(): string {
        return this.title;
    }

    public setTitle(title: string): void {
        this.title = title;
    }

    public getAuthor(): string {
        return this.author;
    }

    public setAuthor(author: string): void {
        this.author = author;
    }

    public getYear(): number {
        return this.year;
    }

    public setYear(year: number): void {
        this.year = year;
    }

    public getInfo(): string {
        return `${this.id} - ${this.title} - ${this.author} - ${this.year}`;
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

    public deleteBookById(id: number): void {
        const initialLength = this.books.length;
        this.books = this.books.filter(book => book.getId() !== id);
        if (this.books.length < initialLength) {
            console.log(`Sách có ID ${id} đã bị xóa.`);
        } else {
            console.log(`Không tìm thấy sách có ID ${id}.`);
        }
    }

    public updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
        for (let book of this.books) {
            if (book.getId() === id) {
                book.setTitle(newTitle);
                book.setAuthor(newAuthor);
                book.setYear(newYear);
                console.log(`Sách có ID ${id} đã được cập nhật.`);
                return;
            }
        }
        console.log(`Không tìm thấy sách có ID ${id}.`);
    }
}

const book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941);
const book2 = new Book(2, "Harry Potter", "J.K. Rowling", 1997);
const book3 = new Book(3, "Sherlock Holmes", "Arthur Conan Doyle", 1892);

const library = new Library();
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
