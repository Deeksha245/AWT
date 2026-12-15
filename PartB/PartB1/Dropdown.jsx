function Dropdown(props) {
  return (
    <select onChange={(e) => props.onSelect(e.target.value)}>
      <option>Select a country</option>
      {props.options.map((item) => (
        <option key={item}>{item}</option>
      ))}
    </select>
  );
}

export default Dropdown;
