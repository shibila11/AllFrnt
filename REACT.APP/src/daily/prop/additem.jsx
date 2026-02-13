import React, { useState } from 'react'

function App() {
    let [fruits, setfruits] = useState(['mango', 'banana', 'cherry']);
    let [newfruits, setnewfruits] = useState("")
    console.log(fruits);
    function addFruit() {
        if (newfruits == "") return;
        setfruits([...fruits, newfruits])
        setnewfruits("")
    }

    return (
        <>
            <ul>
                {
                    fruits.map((fruit, i) =>
                        <li key={i}>{fruit}</li>
                    )
                }
            </ul>
            <input type="text"
                value={newfruits}
                onChange={(e) => setnewfruits(e.target.value)} />
            <button onClick={addFruit}>Add Fruit</button>


        </>
    )

}

export default App
