"use client";
import { useMemo, useState } from "react";
import { Space, Input, List, Typography } from "antd";
import { mixTriplets } from "../lib/mixTriplets";

export default function MixPage() {
  const [colors, setColors] = useState("merah,kuning,hijau,pink,ungu");
  const [items, setItems] = useState("baju,celana,topi,jaket,sepatu");
  const [promos, setPromos] = useState("Diskon,Sale,Diskon,Sale,Sale");
  const [q, setQ] = useState("");

  const arr = (s:string) => s.split(",").map(x=>x.trim()).filter(Boolean);
  const output = useMemo(() => mixTriplets(arr(colors), arr(items), arr(promos)), [colors, items, promos]);
  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return s ? output.filter(o => o.toLowerCase().includes(s)) : output;
  }, [q, output]);

  return (
    <main style={{ padding: 24 }}>
      <Space direction="vertical" style={{ width: "100%" }}>
        <Typography.Title level={3}>Array Mixer</Typography.Title>
        <Input addonBefore="Colors" value={colors} onChange={e=>setColors(e.target.value)} />
        <Input addonBefore="Items"  value={items}  onChange={e=>setItems(e.target.value)} />
        <Input addonBefore="Promos" value={promos} onChange={e=>setPromos(e.target.value)} />
        <Input.Search placeholder="Search output…" allowClear onChange={(e)=>setQ(e.target.value)} />
        <List bordered dataSource={filtered} renderItem={(t)=> <List.Item>{t}</List.Item>} />
      </Space>
    </main>
  );
}
