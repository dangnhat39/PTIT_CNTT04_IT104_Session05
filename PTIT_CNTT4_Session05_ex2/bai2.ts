class Student {
    constructor(
        public id: number,
        public age: number,
        public email: string
    ) { }

    showInfo(): void {
        console.log(`ID: ${this.id}, Age: ${this.age}, Email: ${this.email}`);
    }
}

let students: Student[] = [];

students.push(new Student(1, 20, "sv1@example.com"));
students.push(new Student(2, 21, "sv2@example.com"));
students.push(new Student(3, 22, "sv3@example.com"));

for (let student of students) {
    student.showInfo();
}
