import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
 
export default function AdminList() {
  const [rows, setRows] = useState([]);
 
  const load = async () => {
    const { data } = await supabase
      .from("scp")
      .select("id, item_number, object_class, image")
      .order("created_at", { ascending: false });
    setRows(data ?? []);
  };
 
  useEffect(() => { load(); }, []);
 
  const onDelete = async (id) => {
    if (!confirm("Delete this SCP?")) return;
    await supabase.from("scp").delete().eq("id", id);
    await load();
  };
 
  return (
<table className="table">
<thead>
<tr>
<th>Item #</th>
<th>Class</th>
<th>Image</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
        {rows.map((r) => (
<tr key={r.id}>
<td>{r.item_number}</td>
<td>{r.object_class}</td>
<td>{r.image ? "✅" : "—"}</td>
<td>
<Link to={`/admin/edit/${r.id}`}>Edit</Link>{" "}
<button onClick={() => onDelete(r.id)}>Delete</button>
</td>
</tr>
        ))}
        {rows.length === 0 && <tr><td colSpan="4">No SCPs found.</td></tr>}
</tbody>
</table>
  );
}