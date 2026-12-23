import { Component } from "react";
// import PropTypes from "prop-types";

class GreetingMessage extends Component {
  render() {
    console.log(this.props.username);
    return (
      <div>
        <h1>
          Good Morning, {this.props.username}!
        </h1>
        <h2>{this.props.message}</h2>
        <h3>Example: {this.props.example}</h3>
        <h3>Concepts Covered</h3>
        <ul>
            {this.props.concept.map((value) => {
                return <li key={value}>{value}</li>
            })}
        </ul>
        <h3>Details of Props</h3>
        <h4>Defintion: {this.props.detailsOfProps.props}</h4>
        <h4>Rule: {this.props.detailsOfProps.direction}</h4>
      </div>
    );
  }
}

export default GreetingMessage;