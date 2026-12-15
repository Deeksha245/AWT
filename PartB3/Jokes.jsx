function Joke(props) {
  return (
    <div className="box" onClick={props.onClick}>
      <h3>{props.title}</h3>
    </div>
  );
}

export default Joke;
