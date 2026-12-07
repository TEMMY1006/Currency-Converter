import React from 'react'

const Test = () => {
    const name = "Ridwan"

const handleclick = () =>{
    alert(Date())
}


  return (

    <div>

<h1>Hello, {name}!</h1>
<button onClick={handleclick}> get date</button>


    </div>
  )
}

export default Test