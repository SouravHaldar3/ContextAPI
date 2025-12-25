import Item from './component/Item'
import './App.css'
import './index.css'
import Cart from './component/Cart';

function App() {
  

  return (
    <div className="App">
      <Item name="Macbook Pro" price={100000}/>
      <Item name="Pendrive" price={4000}/>
      <Item name="Mobile" price={35000}/>
      <Cart/>
    </div>
  );
}

export default App;
