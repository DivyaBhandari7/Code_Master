var courses = [

    {
        title: "NumPy and Pandas for Data Science",
        category: "python",
        free: true,
        description: "Learn arrays, DataFrames and data cleaning.",
        chips: ["Beginner friendly", "NumPy", "Pandas"],
        price: "Free"
    },

    {
        title: "Python Full Course for Beginners",
        category: "python",
        free: true,
        description: "Learn variables, loops, OOP and file handling.",
        chips: ["Beginner friendly", "OOP", "11+ hours"],
        price: "Free"
    },

    {
        title: "Low Level Design in Python",
        category: "python",
        free: true,
        description: "Learn design patterns and SOLID principles.",
        chips: ["Design patterns", "SOLID"],
        price: "Free"
    },

    {
        title: "Zero to Hero: Python DSA",
        category: "dsa",
        free: false,
        description: "Learn DSA with 400+ coding problems.",
        chips: ["1 year access", "400+ problems", "Certificate"],
        price: "₹2,499"
    },

    {
        title: "FastAPI Web Development",
        category: "backend",
        free: false,
        description: "Build REST APIs and learn backend development.",
        chips: ["1 year access", "JWT login", "pytest"],
        price: "₹2,199"
    },

    {
        title: "Python DSA YouTube Course",
        category: "dsa",
        free: true,
        description: "Learn Python DSA basics with practice problems.",
        chips: ["Beginner friendly", "Practice problems"],
        price: "Free"
    }

];


var output = "";

for (var i = 0; i < courses.length; i++) {

    var price = courses[i].price;
    var priceClass = "free";

    if (courses[i].free == false) {
        priceClass = "";
    }

    output += '<div class="card"> <div class="thumb"> <b>Popular</b><span>' + price + '</span> </div> <div class="card-body"><small>' + courses[i].category + '</small><h3>' + courses[i].title + '</h3><p>' + courses[i].description + '</p><div class="chips">';

    for (var j = 0; j < courses[i].chips.length; j++) {
        output += '<span>' + courses[i].chips[j] + '</span>';
    }

    output += '</div> <div class="foot"> <span class="price ' + priceClass + '">' + price + '</span> <span class="btn"><a href="#">View</a></span> </div> </div> </div>';
    console.log(output);
}

document.getElementById("courseList").innerHTML = output;
