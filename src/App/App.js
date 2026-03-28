import "../App/App.css";
import RenderEffectComponent from "../ToDo/RenderEffectComponent";
import LayoutDOMComponent from "../ToDo/LayoutDOMComponent";
import UseStateComponent from "../RandomName/UseStateComponent";
import UserProfileComponent from "../RegForm/UserProfileComponent";
//import UseRefComponent from "./UseRefComponent";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <RenderEffectComponent />
        <LayoutDOMComponent />
        <UseStateComponent />
        <UserProfileComponent />
        {/* <UseRefComponent /> */}
      </header>
    </div>
  );
}

export default App;
