import { useParams } from "react-router-dom";
import data from "../../db.json";
import "./DishDetails.css";

function DishDetails() {

    //get both IDs from the URL
    //need restaurant id, then based off restaurant id we get dish id
    const { restaurantId, dishId } = useParams();

    //find the dish matching both the restaurant and its dish id
    const dish = data.dishes.find(
        (dish) =>
            dish.restaurantId === Number(restaurantId) &&
            dish.id === Number(dishId)
    );

    // Check if the dish exists
    if (!dish) {
        return <h2>Dish Not Found</h2>;
    }

    //find the restaurant name
    const restaurant = data.restaurants.find(
        (restaurant) => restaurant.id === dish.restaurantId
    );

    return (
        <div className="DishDetails">
            <h1>{dish.name}</h1>

            <p>Dish ID: {dish.id}</p>
            <p>Restaurant ID: {dish.restaurantId}</p>
            <p>Restaurant: {restaurant?.name || "Unknown"}</p>
            <p>Category: {dish.category}</p>
            <p>Price: ${dish.price.toFixed(2)}</p>
            <p>Vegetarian: {dish.veg ? "Yes" : "No"}</p>
        </div>
    );
}

export default DishDetails;