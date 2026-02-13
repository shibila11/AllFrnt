import React from 'react'

function App() {
    function handlebtn(){
        alert("button clicked")
    }
  return (
    <div>
      <button onClick={handlebtn}>click</button>
    </div>
  )
}

export default App
