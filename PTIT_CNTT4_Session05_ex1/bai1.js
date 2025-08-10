var Vehicle = /** @class */ (function () {
    function Vehicle(vehicleName, productionYear, manufacturer) {
        this.vehicleName = vehicleName;
        this.productionYear = productionYear;
        this.manufacturer = manufacturer;
    }
    return Vehicle;
}());
var carA = new Vehicle("Camry", 2020, "Toyota");
var carB = new Vehicle("Model S", 2023, "Tesla");
console.log("T\u00EAn xe: ".concat(carA.vehicleName, ", N\u0103m: ").concat(carA.productionYear, ", H\u00E3ng: ").concat(carA.manufacturer));
console.log("T\u00EAn xe: ".concat(carB.vehicleName, ", N\u0103m: ").concat(carB.productionYear, ", H\u00E3ng: ").concat(carB.manufacturer));
