import "./App.css";
import Header from "./componenets/Header/Header";
import Main from "./componenets/Main/Main";
import Sidebar from "./componenets/Sidebar/Sidebar";
function App() {
  return (
    <>
      <div className="parent">
        <div className="left">
          <Sidebar />
        </div>
        <div className="right">
          <Header />
          <Main />
        </div>
      </div>
    </>
  );
}

export default App;
