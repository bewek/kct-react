import { useDispatch, useSelector } from "react-redux";
import "../style.css";
import { clearItemToCart, removeItemToCart } from "../redux/slice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItem = useSelector((state) => state.cart.items);

  console.log(cartItem);

  const [cartData, setCartData] = useState(cartItem);

  useEffect(() => {
    setCartData(cartItem);
  }, [cartItem]);

  const manageCartQuantity = (id, q) => {
    console.log(id, q);
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
    const addedCartItem = cartData.map((item) => {
      return item.id == id ? { ...item, quantity } : item;
    });
    setCartData(addedCartItem);
  };

  const handleCheckout = () => {
    dispatch(clearItemToCart());
    localStorage.clear();
    alert("Item Placed");
    navigate("/product");
  };
  return (
    <div style={styles.cartContainer}>
      <div style={styles.cartHeader}>
        <h2 style={styles.cartText}>Your Cart Items</h2>
        <span style={styles.cartLength}>{cartData.length} items</span>
      </div>

      {cartData.length > 0 ? (
        cartData.map((item) => (
          <div key={item.id} style={styles.cartItem}>
            <div style={styles.itemInfo}>
              <img src={item.thumbnail} alt="" style={styles.img} />
              <div style={styles.itemDetail}>
                <h4>{item.title}</h4>
                <p>{item.brand}</p>
              </div>
            </div>

            <div style={styles.itemActions}>
              <div style={{ display: "flex" }}>
                <div style={styles.qtyContainer}>
                  <input
                    type="number"
                    placeholder="Enter Quantity"
                    style={{ margin: "15px" }}
                    onChange={(e) =>
                      manageCartQuantity(item.id, e.target.value)
                    }
                  />
                  {/* <button
                    onClick={() =>
                      manageCartQuantity(item.id, (item.quantity || 1) - 1)
                    }
                  >
                    -
                  </button>
                  <p>{item.quantity ? item.quantity : 1}</p>
                  <button
                    onClick={() =>
                      manageCartQuantity(item.id, (item.quantity || 1) + 1)
                    }
                  >
                    +
                  </button> */}
                </div>
                <div>
                  <span style={styles.price}>
                    ${" "}
                    {(item.quantity
                      ? item.price * item.quantity
                      : item.price
                    ).toFixed(2)}
                  </span>
                  <button
                    style={styles.removeBtn}
                    onClick={() => dispatch(removeItemToCart(item))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <h4>No any Items on cart</h4>
      )}

      <div style={styles.totalPrice}>
        Total Price: ${" "}
        {cartData
          .reduce(
            (sum, item) =>
              item.quantity
                ? sum + item.price * item.quantity
                : sum + item.price,
            0,
          )
          .toFixed(2)}
      </div>

      <button
        className="mt-3 p-3 bg-primary text-white rounded font-semibold cursor-pointer"
        onClick={handleCheckout}
      >
        Place Order
      </button>
    </div>
  );
};

export default Cart;
const styles = {
  cartContainer: {
    maxWidth: "800px",
    margin: "auto",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
    marginTop: "20px",
  },
  cartHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    paddingBottom: "20px",
    borderBottom: "1px solid #ccc",
  },
  cartText: {
    fontSize: "20px",
    fontWeight: "bold",
    margin: 0,
  },
  cartLength: {
    fontSize: "20px",
    fontWeight: "bold",
    margin: 0,
  },
  cartItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 0",
    borderBottom: "1px solid #ccc",
  },
  itemInfo: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  img: {
    height: "100px",
    width: "100px",
    objectFit: "cover",
    borderRadius: "10px",
  },
  itemActions: {
    textAlign: "right",
  },
  price: {
    fontSize: "16px",
    fontWeight: "bold",
    marginBottom: "10px",
    display: "block",
    color: "blue",
  },
  removeBtn: {
    marginTop: "12px",
    padding: "10px",
    backgroundColor: "teal",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: "pointer",
  },
  totalPrice: {
    textAlign: "right",
    marginBottom: "20px",
    marginTop: "20px",
    fontWeight: "bold",
    color: "blue",
  },

  qtyContainer: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginRight: "20px",
  },

  qtyBtn: {
    padding: "6px 12px",
    fontSize: "18px",
    border: "1px solid #ccc",
    background: "#f5f5f5",
    cursor: "pointer",
    borderRadius: "4px",
  },

  qtyInput: {
    width: "50px",
    textAlign: "center",
    padding: "5px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
};
