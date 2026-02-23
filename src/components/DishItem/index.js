import './index.css'

const DishItem = ({dish, count, onIncrease, onDecrease}) => {
  const {
    dish_id: dishId,
    dish_name: dishName,
    dish_price: dishPrice,
    dish_currency: dishCurrency,
    dish_description: dishDescription,
    dish_calories: dishCalories,
    dish_image: dishImage,
    dish_Availability: dishAvailability,
    dish_Type: dishType,
    addonCat,
  } = dish

  return (
    <li className="dish-card">
      <div className={dishType === 2 ? 'veg-box' : 'nonveg-box'} />

      <div className="dish-info">
        <h1 className="dish-name">{dishName}</h1>

        <p className="price">
          {dishCurrency} {dishPrice}
        </p>

        <p className="desc">{dishDescription}</p>

        <p className="calories">{dishCalories} calories</p>

        {addonCat.length > 0 && (
          <p className="custom">Customizations available</p>
        )}

        {!dishAvailability ? (
          <p className="not-avail">Not available</p>
        ) : (
          <div className="counter">
            <button type="button" onClick={() => onDecrease(dishId)}>
              -
            </button>

            <p className="count">{count}</p>

            <button type="button" onClick={() => onIncrease(dishId)}>
              +
            </button>
          </div>
        )}
      </div>

      <img src={dishImage} alt={dishName} className="dish-img" />
    </li>
  )
}

export default DishItem
