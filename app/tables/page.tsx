'use client'

import { Person } from "@/components/people";
import Tables from "@/components/tables";
import { Label } from "@/components/ui/label";
import { Input, Button } from "@base-ui/react";
import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface Table {
  name: string;
  number: number;
  people: Person[]
}

export default function TablesPage() {
  const [tables, setTables] = useState<Table[]>([]);
  const [name, setName] = useState<string>("");
  const [number, setNumber] = useState<number>(0);

  const nameRef = useRef<HTMLInputElement>(null);

  const handleNumberChange = (value: number) => {
    if(value > 0) setNumber(value);
  }

  const handleNewTable = () => {
    if(!(number > 0)) return;

    const newTables: Table[] = [...tables, { name, number, people: [] }]

    setTables(newTables)

    localStorage.setItem("tables", JSON.stringify(newTables))

    setNumber(0);
    setName("");

    nameRef.current?.focus();
  }

  useEffect(() => {
    const data = localStorage.getItem("tables")

    if(data)
      setTables(JSON.parse(data))
  }, [])

  
return (
  <main className="min-h-screen bg-background px-6 py-12">
    <div className="mx-auto max-w-5xl space-y-10">

      {/* HEADER */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Tables
        </h1>
        <p className="text-muted-foreground">
          Create and manage your tables.
        </p>
      </div>

      {/* NEW TABLE INPUT */}
      <div className="rounded-xl border bg-card p-6 shadow-sm space-y-5">
        <div>
          <h2 className="text-lg font-semibold">Add a new table</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Enter the table name and its seating capacity.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">

          <div className="space-y-2">
            <Label htmlFor="name">Table name</Label>
            <Input
              ref={nameRef}
              id="name"
              type="text"
              name="name"
              placeholder="e.g. VIP Table"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="number">Number of seats</Label>
            <Input
              id="number"
              type="number"
              name="number"
              min="1"
              placeholder="e.g. 8"
              value={number}
              onChange={(e) => handleNumberChange(Number(e.target.value))}
            />
          </div>

          <Button
            onClick={handleNewTable}
            disabled={number <= 0}
            className="w-full sm:w-auto cursor-pointer"
          >
            <Plus className="mr-2 h-4 w-4 inline" />
            Add Table
          </Button>

        </div>
      </div>

      {/* TABLE LIST */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">
            All Tables
          </h2>

          <span className="text-sm text-muted-foreground">
            {tables.length} {tables.length === 1 ? "table" : "tables"}
          </span>
        </div>

        <Tables tables={tables} setTables={setTables} />
      </div>

    </div>
  </main>
);

}