import AddItem from "./components/AddItem";
import InventoryList from "./components/InventoryList";




export default function App() {
  return (
    <div>
    <h1>Inventory</h1>
    <div className="container space-y-4">

         <AddItem />
      <InventoryList />
     
  
      
    </div></div>
  );
}
