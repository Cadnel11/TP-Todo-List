import { useState } from 'react'
import './App.css'
import Formulaire from './formulaire'

function App() {
  

  return (
    <>
      <div className='flex items-center justify-center m-auto mt-25'>
        <div className='bg-gray-500 w-120 h-auto rounded-lg p-6 pb-4'>
          <Formulaire/>
        </div>
      </div>
    </>
  )
}

export default App
