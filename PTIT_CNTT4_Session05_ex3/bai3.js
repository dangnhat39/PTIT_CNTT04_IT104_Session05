var Employee = /** @class */ (function () {
    function Employee(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    Employee.prototype.printInfo = function () {
        console.log("T\u00EAn: ".concat(this.name));
        console.log("C\u00F4ng ty: ".concat(this.company));
        console.log("S\u1ED1 \u0111i\u1EC7n tho\u1EA1i: ".concat(this.phone));
    };
    return Employee;
}());
var emp1 = new Employee("Nguyễn Văn A", "OpenAI", "0123456789");
emp1.printInfo();
