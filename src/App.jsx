import React from "react";
import './mystyle.css'


class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0
    };
  }


  increment = () => {
    this.setState({
      count: this.state.count + 1
    });
  };

  decrement = () => {
    this.setState({
      count: this.state.count - 1
    });
  };

  multiplay = () => {
    this.setState({
      count: this.state.count * this.state.count
    })
  }

  reset = () => {
    this.setState({
      count: 0
    })
  }

  denide = () => {
    this.setState({
      count: this.state.count / 2
    })
  }

  render() {
    return (
      <div className="counter">
        <h1>Счетчик: </h1>
        <p>{this.state.count}</p>

        <button onClick={this.increment}>+</button>
        <button onClick={this.decrement}>-</button>
        <button onClick={this.multiplay}>*</button>
        <button onClick={this.denide}>/</button>
        <button onClick={this.reset}>reset</button>
        
      </div>
    );
  }
}


export default App;