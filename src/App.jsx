import { useEffect, useState } from 'react'

import UserCard from './UserCard'

import './App.css'


function App() {

  const [data, setData] = useState([])

  useEffect(() => {
    getAPIData()
  }, [])

  const getAPIData = () => {
    fetch('https://jsonplaceholder.typicode.com/comments').then(response => {
      response.json().then((data) => {
        console.log(data)
        setData(data)
      })
    })
  }

  return (
    <>
      <h1 className='text-center my-5'>Comments</h1>

      <div className='row m-5'>
        {
          data.map((item) => (
            <div className='col-lg-4 mb-5'>
              <UserCard key={item.id} data={item} />
            </div>
          ))
        }
      </div>
    </>
  )
}

export default App
