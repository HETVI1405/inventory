import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateItem, sellItem } from "../features/inventorySlice";
import { useState } from "react";


const currency = (n)=> new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR' }).format(n);

export default function InventoryList(){
  const items = useSelector((s)=> s.inventory);
  const dispatch = useDispatch();
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name:'', qty:0, cp:0, sp:0 });
  const [sellQty, setSellQty] = useState({}); // per-item sell count

  const startEdit = (it)=>{
    setEditingId(it.id);
    setForm({ name: it.name, qty: it.qty, cp: it.cp, sp: it.sp });
  };
  const saveEdit = (id)=>{
    dispatch(updateItem({ id, ...form }));
    setEditingId(null);
  };

  return (
    <div className="card overflow-x-auto">
      <table className="table">
        <thead>
          <tr className="text-left">
            <th className="th">Name</th>
            <th className="th">Qty</th>
            <th className="th">CP</th>
            <th className="th">SP</th>
            <th className="th">Total Value (CP×Qty)</th>
            <th className="th">Sold</th>
            <th className="th">Profit/Loss</th>
            <th className="th">Actions</th>
          </tr>
        </thead>
        <tbody>
        {items.map(it=>{
          const total = it.qty * it.cp;
          const sellCount = Number(sellQty[it.id] ?? 1);
          return (
            <tr key={it.id}>
              <td className="td">
                {editingId===it.id ? (
                  <input className="input" value={form.name}
                    onChange={(e)=>setForm(f=>({...f, name:e.target.value}))}/>
                ): it.name}
              </td>
              <td className="td w-24">
                {editingId===it.id ? (
                  <input className="input" type="number" value={form.qty}
                    onChange={(e)=>setForm(f=>({...f, qty:e.target.value}))}/>
                ): it.qty}
              </td>
              <td className="td w-32">
                {editingId===it.id ? (
                  <input className="input" type="number" value={form.cp}
                    onChange={(e)=>setForm(f=>({...f, cp:e.target.value}))}/>
                ): currency(it.cp)}
              </td>
              <td className="td w-32">
                {editingId===it.id ? (
                  <input className="input" type="number" value={form.sp}
                    onChange={(e)=>setForm(f=>({...f, sp:e.target.value}))}/>
                ): currency(it.sp)}
              </td>
              <td className="td">{currency(total)}</td>
              <td className="td">{it.sold}</td>
              <td className={`td ${it.profit>=0 ? 'text-green-600' : 'text-red-600'}`}>
                {currency(it.profit)}
              </td>
              <td className="td">
                {editingId===it.id ? (
                  <div className="flex gap-2">
                    <button className="btn btn-success" onClick={()=>saveEdit(it.id)}>Save</button>
                    <button className="btn btn-warning" onClick={()=>setEditingId(null)}>Cancel</button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2 items-center">
                    <button className="btn btn-warning" onClick={()=>startEdit(it)}>Edit</button>
                    <button className="btn btn-danger" onClick={()=>dispatch(removeItem(it.id))}>Delete</button>
                    <input className="input w-20" type="number" min="1"
                      value={sellCount}
                      onChange={(e)=>setSellQty(s=>({...s, [it.id]: e.target.value}))} />
                    <button className="btn btn-primary"
                      onClick={()=>dispatch(sellItem({ id: it.id, count: sellCount }))}
                      disabled={sellCount<=0 || sellCount>it.qty}
                    >
                      Sell
                    </button>
                  </div>
                )}
              </td>
            </tr>
          )
        })}
        </tbody>
      </table>
    </div>
  )
}
