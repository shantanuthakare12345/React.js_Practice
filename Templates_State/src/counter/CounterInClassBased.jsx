import { Component } from "react";

class CounterInClassBased extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
            Add</button>
        <button onClick={() => this.setState({ count: this.state.count - 1 })}>
            Sub</button>
      </div>
    );
  }
}

export default CounterInClassBased;