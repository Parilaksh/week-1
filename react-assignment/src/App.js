import PersonalInfo from "./components/PersonalInfo";
import DateTime from "./components/DateTime";
import Greeting from "./components/Greeting";
import ItemList from "./components/ItemList";
import UserCard from "./components/UserCard";
import ProductList from "./components/ProductList";

import "./App.css";
function App() {
  return (
    <div>
      <PersonalInfo />
      <DateTime />
      <Greeting />
      <ItemList />
      <UserCard name="Parilaksh" age={21} email="test@gmail.com" />
      <ProductList />
    </div>
  );
}

export default App;