import React, { useEffect, useState } from 'react'

function App() {
  let [formData, setformData] = useState({ userName: "", userEmail: "", userPass: "" })
  let [currentUsers,setCurrentUsers]=useState([])


  function handlechange(e) {

    let { name, value } = e.target
    setformData({ ...formData, [name]: value })


  }

  useEffect(()=>{
    fetch("http://localhost:3000/users")
         .then(res=>res.json())
         .then(data=>setCurrentUsers(data))
         .catch((error)=>{console.log(error.message);
         })
  ,[formData]})

  async function formSubmit(e) {
    e.preventDefault()

    if (!formData.userName) {
      alert("Please enter your name")
      return
    }

    if (!formData.userEmail) {
      alert("Please enter your email")
      return
    }

    if (!formData.userPass) {
      alert("Please enter your password")
      return
    }

    if (formData.userPass.length < 6) {
      alert("Password must be at least 6 characters")
      return
    }

          let response= await fetch("http://localhost:3000/users")
          let users=await response.json()
          for(let i=0;i<users.length;i++){
           if(users[i].userName===formData.userName){
             setformData({ userName: "", userEmail: "", userPass: "" })
            alert("user name already exist")
            return;
           }

            
          }


         
          
          

    alert(`Welcome ${formData.userName}`)

    await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)

    })
    setformData({ userName: "", userEmail: "", userPass: "" })


  }


  return (
    <>
      <form onSubmit={formSubmit}>
        <input type="text" name="userName" placeholder="entre your name" value={formData.userName} onChange={handlechange} />
        <input type="text" name="userEmail" placeholder="entre your emil" value={formData.userEmail} onChange={handlechange} />
        <input type="text" name="userPass" placeholder="entre your password" value={formData.userPass} onChange={handlechange} />
        <button>submit</button>
      </form>


     <ul>
  {
  currentUsers.map((currentUser, i) => (
    <li key={i}>name:  {currentUser.userName}<br/>email:  {currentUser.userEmail}</li>
  ))
  }
</ul>

    </>
  )
}

export default App
