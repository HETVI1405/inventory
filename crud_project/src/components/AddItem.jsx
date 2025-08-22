import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../features/inventorySlice";


export default function AddItem() {
  const [name, setName] = useState("");
  const [qty, setQty] = useState(1);
  const [cp, setCp] = useState(0);
  const [sp, setSp] = useState(0);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || qty <= 0) return;
    dispatch(addItem({ name, qty, cp, sp }));
    setName(""); setQty(1); setCp(0); setSp(0);
  };

  return (
    <form onSubmit={handleSubmit} className="card flex flex-wrap gap-3 items-end" style={{marginLeft:"-5%", width:"40%",marginRight:"1%"}}>
      <div className="flex flex-col" style={{paddingright:"20px",paddingTop:"50px"}}>
        <label className="label" style={{marginRight:"6px"}}>Item</label>
        <input className="input" placeholder="Product name"
          value={name} onChange={(e)=>setName(e.target.value)} />
      </div>
      <div className="flex flex-col" style={{paddingright:"20px",paddingTop:"10px"}} >
        <label className="label">Quantity</label>
        <input className="input w-28" type="number" min="1"
          value={qty} onChange={(e)=>setQty(e.target.value)} />
      </div>
      <div className="flex flex-col" style={{paddingright:"20px",paddingTop:"10px"}}>
        <label className="label">Cost Price (CP)</label>
        <input className="input w-40" type="number" min="0"
          value={cp} onChange={(e)=>setCp(e.target.value)} />
      </div>
      <div className="flex flex-col" style={{paddingright:"20px",paddingTop:"10px"}}>
        <label className="label">Selling Price (SP)</label>
        <input className="input w-40" type="number" min="0"
          value={sp} onChange={(e)=>setSp(e.target.value)} />
      </div>
      <button className="btn btn-primary" style={{width:"80%",margin:"10%"}}>Add Item</button>
    </form>
  );
}
