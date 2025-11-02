import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, useParams } from "react-router-dom";
 
export default function AdminForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const [item_number, setItem] = useState("");
  const [object_class, setClass] = useState("");
  const [description, setDesc] = useState("");
  const [containment, setContain] = useState("");
  const [file, setFile] = useState(null);
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);
 
  useEffect(() => {
    if (!id) return;
    (async () => {
      const { data } = await supabase.from("scp").select("*").eq("id", id).single();
      if (data) {
        setItem(data.item_number);
        setClass(data.object_class);
        setDesc(data.description);
        setContain(data.containment);
        setImage(data.image);
      }
    })();
  }, [id]);
 
  const uploadImage = async (file) => {
    const ext = file.name.split(".").pop();
    const path = `scp-${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("scp-images").upload(path, file);
    if (error) throw error;
    const { data } = supabase.storage.from("scp-images").getPublicUrl(path);
    return data.publicUrl;
  };
 
  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let imgUrl = image;
      if (file) imgUrl = await uploadImage(file);
      const payload = { item_number, object_class, description, containment, image: imgUrl };
      if (id) await supabase.from("scp").update(payload).eq("id", id);
      else await supabase.from("scp").insert(payload);
      nav("/admin");
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };
 
  return (
<form onSubmit={onSubmit} className="form">
<label>Item #</label>
<input value={item_number} onChange={(e) => setItem(e.target.value)} required />
 
      <label>Object Class</label>
<input value={object_class} onChange={(e) => setClass(e.target.value)} required />
 
      <label>Containment Procedures</label>
<textarea value={containment} onChange={(e) => setContain(e.target.value)} />
 
      <label>Description</label>
<textarea value={description} onChange={(e) => setDesc(e.target.value)} />
 
      <label>Image</label>
<input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
      {image && <img src={image} alt="preview" className="preview" />}
 
      <button disabled={saving} type="submit">{id ? "Update" : "Create"}</button>
</form>
  );
}