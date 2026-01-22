import React,{useEffect, useState} from 'react'
import './App.css'
export default function App() {
  const [count, setCount] = useState(0);
  const [time, setTime] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '' });

  function increment(){
    setCount(count + 1);
    console.log('Counter incremented:', count + 1);
  }

  function reset(){
    setCount(0);
    console.log('Counter reset: 0');
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert(`Name: ${formData.name}\nEmail: ${formData.email}`);
  }

  function handleFormReset() {
    setFormData({ name: '', email: '' });
    console.log('Form reset');
  }

  useEffect(() => {
    console.log('Component mounted');
  },[])

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [])
  return (
    <div className="App">
      <h1>Timer App</h1>
      <p>Time spent on page: <span className="timer">{time}s</span></p>
      
      <h2>Counter App</h2>
      <p>Click the button to increment the counter</p>
      <button onClick={increment}>Increment</button>
      <p>Counter: {count}</p>
      <p>Click the button to reset the counter.</p>
      <button onClick={reset}>Reset</button>

      <h2>Contact Form</h2>
      <form onSubmit={handleFormSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input 
            type="text" 
            id="name"
            name="name" 
            value={formData.name}
            onChange={handleFormChange}
            placeholder="Enter your name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input 
            type="email" 
            id="email"
            name="email" 
            value={formData.email}
            onChange={handleFormChange}
            placeholder="Enter your email"
            required
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">Submit</button>
          <button type="reset" className="btn-secondary" onClick={handleFormReset}>Reset</button>
        </div>
      </form>
    </div>
    
  )
}
