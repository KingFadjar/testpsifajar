"use client";
import { useEffect, useMemo, useState } from "react";
import { Table, Input, Image, Space, Typography } from "antd";

type RU = {
  name: string; location: string; email: string; age: number | null;
  phone: string; cell: string; picture: string[];
};
const API_BASE = process.env.NEXT_PUBLIC_API_BASE!;

export default function RandomUsersPage() {
  const [data, setData] = useState<RU[]>([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const results = 10;

  useEffect(() => {
    (async () => {
      setLoading(true);
      const r = await fetch(`${API_BASE}/api/random-users?results=${results}&page=${page}`, { credentials: "include" });
      const j = await r.json();
      setData(j.data ?? []);
      setLoading(false);
    })();
  }, [page]);

  const filtered = useMemo(() => {
    const s = q.toLowerCase().trim();
    if (!s) return data;
    return data.filter(d => [d.name,d.location,d.email,d.phone,d.cell].some(v => (v??"").toLowerCase().includes(s)));
  }, [q, data]);

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email", render: (v:string) => <a href={`mailto:${v}`}>{v}</a> },
    { title: "Age", dataIndex: "age", width: 80 },
    { title: "Location", dataIndex: "location" },
    { title: "Phones", render: (_:any, r:RU) => (
        <Space direction="vertical" size="small"><span>{r.phone}</span><span>{r.cell}</span></Space>
      )},
    { title: "Pictures", render: (_:any, r:RU) => (
        <Space>{r.picture.map((p,i)=><Image key={i} src={p} alt="pic" width={40} />)}</Space>
      ) }
  ];

  return (
    <main style={{ padding: 24 }}>
      <Typography.Title level={3}>List</Typography.Title>
      <Input.Search placeholder="Search name/email/location/phone" allowClear onChange={(e)=>setQ(e.target.value)} style={{ maxWidth: 420, marginBottom: 16 }}/>
      <Table rowKey={(r)=>`${r.email}-${r.name}`} columns={columns} dataSource={filtered} loading={loading}
             pagination={{ current: page, onChange:setPage, total: 1000, pageSize: results }}/>
    </main>
  );
}
