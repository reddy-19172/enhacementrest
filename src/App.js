import {useEffect, useState} from 'react'

import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import DishItem from './components/DishItem'

import './App.css'

const dishesApiUrl =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

const App = () => {
  const [data, setData] = useState(null)
  const [activeTab, setActiveTab] = useState(0)
  const [counts, setCounts] = useState({})

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(dishesApiUrl)
      const json = await response.json()
      setData(json[0])
    }
    fetchData()
  }, [])

  const cartCount = Object.values(counts).reduce((sum, each) => sum + each, 0)

  const onIncrease = id => {
    setCounts(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }))
  }

  const onDecrease = id => {
    setCounts(prev => {
      if (!prev[id]) return prev
      return {...prev, [id]: prev[id] - 1}
    })
  }

  if (!data) return <div className="loader">Loading...</div>

  // ✅ camelCase mapping (IMPORTANT)
  const restaurantName = data.restaurant_name
  const tableMenuList = data.table_menu_list
  const dishes = tableMenuList[activeTab].category_dishes

  return (
    <div className="app-container">
      <Header name={restaurantName} cartCount={cartCount} />

      <CategoryTabs
        tabs={tableMenuList}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <ul className="dish-list">
        {dishes.map(dish => (
          <DishItem
            key={dish.dish_id}
            dish={dish}
            count={counts[dish.dish_id] || 0}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />
        ))}
      </ul>
    </div>
  )
}

export default App
