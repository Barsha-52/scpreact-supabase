import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
 
export default function PublicList() {
  const [rows, setRows] = useState([]);
 
  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("scp")
        .select("id, item_number, object_class, image")
        .order("item_number", { ascending: true });
      setRows(data ?? []);
    })();
  }, []);
 
  return (
<div>
<h2>Browse SCPs</h2>
<div className="grid">
        {rows.map((r) => (
<Link key={r.id} className="card link" to={`/scp/${r.id}`}>
            {r.image && (
<img
                src={r.image}
                alt={r.item_number}
                style={{ width: "100%", borderRadius: 8 }}
              />
            )}
<h4>{r.item_number}</h4>
<p className="badge">{r.object_class}</p>
</Link>
        ))}
</div>
</div>
  );
}