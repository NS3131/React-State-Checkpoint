// src/App.js
import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'Gabrielle Union',
        bio: 'An American actress, voice artist, activist, and author.',
        imgSrc: 'https://live.staticflickr.com/3368/4646462345_2dc49edaa1_o.jpg',
        profession: 'Actress & Activist',
      },
      shows: false,
      mountedTime: 0,
    };
    this.toggleShow = this.toggleShow.bind(this);
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow() {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  }

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        <h1>React Class Component Profile</h1>
        <button onClick={this.toggleShow}>
          {shows ? 'Hide Profile' : 'Show Profile'}
        </button>

        {shows && (
          <div className="profile">
            <img src={person.imgSrc} alt={person.fullName} width="200" />
            <h2>{person.fullName}</h2>
            <p><strong>Bio:</strong> {person.bio}</p>
            <p><strong>Profession:</strong> {person.profession}</p>
          </div>
        )}

        <p>⏱️ Time since mounted: {mountedTime} seconds</p>
      </div>
    );
  }
}

export default App;
// src/App.js