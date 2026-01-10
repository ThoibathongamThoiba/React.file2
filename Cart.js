function Cart() {
  const [cart, setCart] = React.useState({
    Apple: { price: 10, qty: 0 },
    Banana: { price: 5, qty: 0 },
    Mango: { price: 20, qty: 0 }
  });

  const update = (item, change) => {
    setCart({
      ...cart,
      [item]: { ...cart[item], qty: Math.max(0, cart[item].qty + change) }
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b.qty, 0);
  const totalPrice = Object.values(cart).reduce((a, b) => a + b.qty * b.price, 0);

  return (
    <div>
      {Object.keys(cart).map(item => (
        <div key={item}>
          {item} ({cart[item].price})
          <button onClick={() => update(item, 1)}>+</button>
          <button onClick={() => update(item, -1)}>-</button>
          Qty: {cart[item].qty}
        </div>
      ))}
      <p>Total Items: {totalItems}</p>
      <p>Total Price: ₹{totalPrice}</p>
    </div>
  );
}