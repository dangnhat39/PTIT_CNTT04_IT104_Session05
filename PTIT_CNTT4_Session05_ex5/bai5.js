var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.getWidth = function () {
        return this.width;
    };
    Rectangle.prototype.setWidth = function (width) {
        this.width = width;
    };
    Rectangle.prototype.getHeight = function () {
        return this.height;
    };
    Rectangle.prototype.setHeight = function (height) {
        this.height = height;
    };
    Rectangle.prototype.getArea = function () {
        return this.width * this.height;
    };
    Rectangle.prototype.getPerimeter = function () {
        return 2 * (this.width + this.height);
    };
    return Rectangle;
}());
var rect = new Rectangle(5, 3);
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(rect.getWidth()));
console.log("Chi\u1EC1u d\u00E0i: ".concat(rect.getHeight()));
console.log("Chu vi: ".concat(rect.getPerimeter()));
console.log("Di\u1EC7n t\u00EDch: ".concat(rect.getArea()));
rect.setWidth(10);
rect.setHeight(6);
console.log("\nSau khi cập nhật:");
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(rect.getWidth()));
console.log("Chi\u1EC1u d\u00E0i: ".concat(rect.getHeight()));
console.log("Chu vi: ".concat(rect.getPerimeter()));
console.log("Di\u1EC7n t\u00EDch: ".concat(rect.getArea()));
