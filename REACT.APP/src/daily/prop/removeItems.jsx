import {useEffect,useState} from 'react'

function App() {
  let [users,setUsers]=useState(["shibi","shamu","chemmu"])
  
  function removeItem(index){
    console.log(index);
    let filterArray=users.filter((_,i)=>{ 
      console.log("hello");
      
      return i !== index
      
   
      
      
    })

    
    setUsers(filterArray)
  }
  
  return (
    
    <ul>
    {
      users.map((user,i)=> <li key={i}>{user}<button onClick={()=>{removeItem(i)}}>remove</button></li>
      
      
    )}
   </ul>
    
  )
}

export default App
