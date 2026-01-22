import React from 'react'
import Navigation from '../component/nav/Navigation'
import Card from '../component/card/card'
import './Home.css'

export default function Home() {
  const cards = [
    {
      name: 'Hithesh',
      email: 'hithesh@gmail.com',
      review: 'Great application with amazing features!',
      rating: '⭐⭐⭐⭐⭐ (5/5)'
    },
    {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      review: 'Very intuitive UI and pleasant experience.',
      rating: '⭐⭐⭐⭐ (4/5)'
    },
    {
      name: 'Bob Lee',
      email: 'bob@example.com',
      review: 'Solid performance and clean design.',
      rating: '⭐⭐⭐⭐⭐ (5/5)'
    }
  ]

  return (
    <>
      <Navigation />
      <div className='home-container'>
        <h1>User Reviews</h1>
        <p>See what our users are saying about our amazing application</p>
        <div className='cards-grid'>
          {cards.map((c, idx) => (
            <Card key={idx} data={c} />
          ))}
        </div>
      </div>
    </>
  )
}
