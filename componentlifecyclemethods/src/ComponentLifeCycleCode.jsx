import { Component } from "react";

export default class ComponentLifeCycleCode extends Component {
  constructor() {
    super();
    console.log("I am a Constructor");
    this.state = {
      count: 0,
      colorValue: "",
    };
  }

  static getDerivedStateFromProps(props, state) {
    console.log("I am a getDerived State from props");
    // console.log(props);
    // console.log(state);
    state.colorValue = props.colorValue;
  }

  shouldComponentUpdate() {
    return true;
    // return false;
  }
  componentWillUnmount() {
    alert("Tata Bye Bye");
  }
  render() {
    console.log("I am a render method");
    return (
      <div>
        <h1>Count: {this.state.count}</h1>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Add
        </button>

        <h1>My fav color is {this.state.color}</h1>
      </div>
    );
  }

  componentDidMount() {
    console.log("I am a component did mount");
  }

  componentDidUpdate() {
    console.log("I am a component did update");
  }
}