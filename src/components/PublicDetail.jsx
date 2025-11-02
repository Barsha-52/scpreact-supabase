import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";
 
export default function PublicDetail() {
  const { id } = useParams();
  const [scp, setScp] = useState(null);
 
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("scp").select("*").eq("id", id).single();
      setScp(data);
    })();
  }, [id]);
 
  if (!scp) return <p>Loading...</p>;
 
  return (
<article>
      {scp.image && (
<img src={scp.image} alt={scp.item_number} className="scp-image" />
      )}
<h2>{scp.item_number}</h2>
<p className="badge">{scp.object_class}</p>
<p><strong>Containment:</strong> {scp.containment}</p>
<p>{scp.description}</p>
</article>
  );
}