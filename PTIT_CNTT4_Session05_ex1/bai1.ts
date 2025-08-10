class Vehicle {
    constructor(
        public vehicleName: string,
        public productionYear: number,
        public manufacturer: string
    ) { }
}

const carA = new Vehicle("Camry", 2020, "Toyota");
const carB = new Vehicle("Model S", 2023, "Tesla");

console.log(`Tên xe: ${carA.vehicleName}, Năm: ${carA.productionYear}, Hãng: ${carA.manufacturer}`);
console.log(`Tên xe: ${carB.vehicleName}, Năm: ${carB.productionYear}, Hãng: ${carB.manufacturer}`);
