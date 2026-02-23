import {FaShoppingCart} from 'react-icons/fa'
import './index.css'

const Header = ({name, cartCount}) => (
  <div className="header">
    <h1 className="title">{name}</h1>

    <div className="orders-container">
      <p className="orders-text">My Orders</p>

      <div className="cart">
        <FaShoppingCart className="cart-icon" />
        <span className="cart-count">{cartCount}</span>
      </div>
    </div>
  </div>
)

export default Header
