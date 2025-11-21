import React from "react";

const FoodGrid = ({ items = [], onAddToCart }) => {
  return (
    <div style={styles.gridContainer}>
      {items.map((item) => (
        <div key={item.id} style={styles.card}>
          <img src={item.image} alt={item.name} style={styles.image} />
          <h3 style={styles.title}>{item.name}</h3>
          <p style={styles.price}>₹{item.price}</p>

          <button
            style={styles.button}
            onClick={() => onAddToCart && onAddToCart(item)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "16px",
    padding: "20px",
  },
  card: {
    background: "#fff",
    padding: "12px",
    borderRadius: "12px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "140px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  title: {
    margin: "10px 0 5px",
    fontSize: "16px",
    fontWeight: "600",
  },
  price: {
    margin: "0 0 10px",
    fontSize: "14px",
    color: "#555",
  },
  button: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ff6b00",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default FoodGrid;
