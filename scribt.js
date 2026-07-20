// Restaurant Menu

const meals = [
    {
        name: "Pizza",
        price: 12,
        status: "Available",
        daysLeft: 0
    },

    {
        name: "Burger",
        price: 10,
        status: "Coming Soon",
        daysLeft: 5
    },

    {
        name: "Pasta",
        price: 15,
        status: "Available",
        daysLeft: 0
    },

    {
        name: "Salad",
        price: 8,
        status: "Sold Out",
        daysLeft: 0
    }
];

function showMeals() {

    meals.forEach(function(meal){

        console.log(
            meal.name +
            " - $" +
            meal.price +
            " - " +
            meal.status
        );

    });

}

showMeals();

function availableMeals(){

    const result = meals.filter(function(meal){

        return meal.status === "Available";

    });

    console.log(result);

}

availableMeals();
function comingSoon(){

    meals.forEach(function(meal){

        if(meal.status === "Coming Soon"){

            console.log(
                meal.name +
                " will be available after " +
                meal.daysLeft +
                " days."
            );

        }

    });

}

comingSoon();