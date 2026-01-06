import React, { Component } from 'react';
import './App.css';

class App extends Component {
 constructor() {
    super();
    this.state = {
      data: {
        name: "Jaideep",
        role: "Developer",
        bio: "Software developer with a passion for building web applications.",
        status: [{label: "Posts", value: 84}, 
                 {label: "Followers", value: 300},
                 {label: "Following", value: 180}],
      },
    };
  }

  render() {
    const { data } = this.state;
    const baseurl = import.meta.env.BASE_URL;
    return (
      <div className='app'>
        <div className='profile'>
          <img src='public/1.jpg' alt='Profile' />
          <div className='info'>
            <legend className='name'>{data.name}</legend>
             <legend className='role'>{data.role}</legend>
              <legend className='bio'>{data.bio}</legend>
              
              <button className='follow'>Follow</button>
              <button className='message'>Message</button>
            </div>
            </div>
            <div className='status'>
                {data.status.map((d) => (
                  <div className='info'>
                    <legend className='value'>{d.value}</legend>
                    <legend className='label'>{d.label}</legend>                    
                  </div>
                ))}
              </div>
      </div>
    );
  }
}

export default App;
