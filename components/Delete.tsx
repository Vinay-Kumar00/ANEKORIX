"use client";
import { useState } from "react";
export default function Delete({ action }: { action: () => Promise<void> }) {
  const [ask, setAsk] = useState(false);
  if (!ask) return <button className="underline text-red-400" onClick={() => setAsk(true)}>Delete</button>;
  return <form action={action} className="flex gap-3"><button className="text-red-400 font-bold">Confirm delete</button><button type="button" onClick={() => setAsk(false)}>Cancel</button></form>;
}
