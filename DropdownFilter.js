class DropdownFilter extends React.Component {
  state = {
    products: ["Phone", "Laptop", "Tablet", "TV"],
    filter: "All"
  };

  render() {
    const filtered =
      this.state.filter === "All"
        ? this.state.products
        : this.state.products.filter(p => p.startsWith("T"));

    return (
      <div>
        <select onChange={(e) => this.setState({ filter: e.target.value })}>
          <option>All</option>
          <option>Starts with T</option>
        </select>

        <ul>
          {filtered.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
    );
  }
}