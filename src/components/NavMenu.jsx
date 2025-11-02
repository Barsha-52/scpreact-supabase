import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "../supabaseClient";
 
export default function NavMenu() {
  const [items, setItems] = useState([]);
  const { pathname } = useLocation();
 
  const load = async () => {
    const { data, error } = await supabase
      .from("scp")
      .select("id, item_number")
      .order("item_number", { ascending: true });
 
    if (!error) setItems(data ?? []);
  };
 
  useEffect(() => {
    load();
    const channel = supabase
      .channel("scp-menu")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "scp" },
        () => load()
      )
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);
 
  return (
<div className="nav-menu">
<h3>SCPs</h3>
<ul>
        {items.map((scp) => (
<li key={scp.id}>
<Link
              to={`/scp/${scp.id}`}
              aria-current={pathname === `/scp/${scp.id}` ? "page" : undefined}
>
              {scp.item_number}
</Link>
</li>
        ))}
        {items.length === 0 && <li>No SCPs yet.</li>}
</ul>
</div>
  );
}