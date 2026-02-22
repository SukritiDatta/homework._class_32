function calculateArea() {
    var choice = prompt(
        "Welcome to Area Calculator \n" +
        "Please enter your choice:\n" +
        "1. Area of Triangle\n" +
        "2. Area of Circle\n" +
        "3. Area of Parallelogram\n" +
        "4. Area of Square\n" +
        "5. Area of Trapezium\n" +
        "6. Area of Rhombus\n"
    );

    if (choice == '1') {
        var b = prompt("Enter base");
        var h = prompt("Enter height");
        var result = Number(b) * Number(h) / 2;
        alert("The Area is " + result);
    }

    else if (choice == '2') {
        var r = prompt("Enter radius");
        var result = 3.1416 * Number(r) * Number(r);
        alert("The Area is " + result);
    }

    else if (choice == '3') {
        var b = prompt("Enter base");
        var h = prompt("Enter height");
        var result = Number(b) * Number(h);
        alert("The Area is " + result);
    }

    else if (choice == '4') {
        var s = prompt("Enter side");
        var result = Number(s) * Number(s);
        alert("The Area is " + result);
    }

    else if (choice == '5') {
        var a = prompt("Enter first base");
        var b = prompt("Enter second base");
        var h = prompt("Enter height");
        var result = (Number(a) + Number(b)) * Number(h) / 2;
        alert("The Area is " + result);
    }

    else if (choice == '6') {
        var d1 = prompt("Enter first diagonal");
        var d2 = prompt("Enter second diagonal");
        var result = Number(d1) * Number(d2) / 2;
        alert("The Area is " + result);
    }

    else {
        alert("Invalid choice ");
    }
}
