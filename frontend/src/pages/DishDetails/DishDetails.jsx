import { useParams } from "react-router-dom";
import useDishDetails from "../../hooks/useDishDetails";
import "./DishDetails.css";

function DishDetails() {

    //get both IDs from the URL
    //need restaurant id, then based off restaurant id we get dish id
    const { restaurantId, dishId } = useParams();
    
    //gets the dish details using /hook/useDishDetails
    const {dish, loading, error} = useDishDetails(dishId);

    // Display while the API request is running
    if (loading) {
        return <p>Loading dish...</p>;
    }

    // Display if the API request fails
    if (error) {
        return <p role="alert">{error}</p>;
    }

    //checks if dish exists
    if (!dish || dish.restaurantId !== Number(restaurantId)){
        return <h2>Dish Not Found</h2>
    }


    return (
        <div className="DishDetails">
            <img
                src={dish.image}
                alt={dish.name}
                className="DishDetails-image"
            />

            <div className="DishDetails-info">
                <h1>{dish.name}</h1>

                <p>Category: {dish.category}</p>
                <p>Price: ${dish.price.toFixed(2)}</p>
                <p>Vegetarian: {dish.veg ? "Yes" : "No"}</p>

                <div className="DishDetails-ids">
                    <p>Dish ID: {dish.id}</p>
                    <p>Restaurant ID: {dish.restaurantId}</p>
                </div>
            </div>
        </div>
    );

}

export default DishDetails;