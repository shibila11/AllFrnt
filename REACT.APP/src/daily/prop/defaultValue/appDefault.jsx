import Home from "./pages/Home";
function App(){
    let isAdmin=true;
    return(
        <>
        <Home role={isAdmin?"admin":"user"}/>
        </>
    )
}
export default App