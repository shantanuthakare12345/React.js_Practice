import { Component } from "react";
import GreetingMessage from "./component/GreeatingMessage";

class App extends Component {
    todayClass(){
        return "Today we are going to learn about React Components";
    }
  render() {
    return (
      <>
        <GreetingMessage username="Shantanu" 
        message={this.todayClass()} 
        example={3} 
        concept={
            ["Feature of react",
            "Comppnents",
            "Way to create components",
            "Jsx"]
        } 
        detailsOfProps={{
            props :
            "Used to transfer data from one component to another component.",
            direction : "Props are the used direction"
        }}/>
        <GreetingMessage username="Akshay" 
        message={this.todayClass()} 
        example={3} 
        concept={
            ["Feature of react",
            "Comppnents",
            "Way to create components",
            "Jsx",
            "Props"]
        } 
        detailsOfProps={{
            props :
            "Used to transfer data from one component to another component.",
            direction : "Props are the used direction"
        }}/>
        <GreetingMessage username="Suresh" 
        message={this.todayClass()} 
        example={3} 
        concept={
            ["Feature of react",
            "Comppnents",
            "Way to create components",
            "Jsx",
            "Props",
            "State"]
        } 
        detailsOfProps={{
            props :
            "Used to transfer data from one component to another component.",
            direction : "Props are the used direction"
        }}/>
      </>
    );
  }
}

export default App;