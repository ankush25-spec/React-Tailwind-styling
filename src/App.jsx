import React from 'react'
import Navbar from './components/section1/Navbar'
import Page1content from './components/section1/Page1content'

const App = () => {
  let users = [
    {
      img: 'https://plus.unsplash.com/premium_photo-1694558642617-607b6891f472?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDY4fHx8ZW58MHx8fHx8',
      tag: 'satisfied',
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661777204046-d7fae72dbcdd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      tag: 'Recommend',
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1683140715644-e4bf38ad5e65?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      tag: 'Undeserve',
    },
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZW1wbG95ZWV8ZW58MHx8MHx8fDA%3D',
      tag: 'Satisfied',
    }
  ]
  return (
    <div>
      <Navbar />
        <Page1content users = {users}/>
    </div>
  )
}

export default App