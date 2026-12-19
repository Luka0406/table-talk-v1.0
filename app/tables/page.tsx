"use client";

import type { Person } from "@/components/people";
import Tables from "@/components/tables";
import { Plus } from "lucide-react";
import { useSyncExternalStore } from "react";

export interface Table {
  name: string;
  number: number;
  people: Person[];
}

const field =
  "mt-2 block h-11 w-full min-w-0 rounded-lg border border-slate-400 bg-background px-3 text-base font-normal focus:outline-2 focus:outline-teal-600";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener("tablesChanged", refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("tablesChanged", refresh);
  };
}

export default function TablesPage() {
  const data = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("tables") || "[]",
    () => null,
  );
  const tables: Table[] | null = data ? JSON.parse(data) : null;

  if (!tables)
    return (
      <main className="p-8" role="status">
        Loading tables…
      </main>
    );

  const guests = tables.reduce((sum, t) => sum + t.people.length, 0);
  const available = tables.reduce(
    (sum, t) => sum + Math.max(0, t.number - t.people.length),
    0,
  );

  function save(next: Table[]) {
    localStorage.setItem("tables", JSON.stringify(next));
    window.dispatchEvent(new Event("tablesChanged"));
  }

  return (
    <main className="mx-auto w-full max-w-5xl space-y-7 px-4 py-8 sm:px-8 sm:py-12">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Tables</h1>
        <p className="mt-2 text-muted-foreground" role="status">
          {tables.length ? (
            <>
              {guests} {guests === 1 ? "guest" : "guests"} seated · {available}{" "}
              {available === 1 ? "seat" : "seats"} available
            </>
          ) : (
            "Create your first table, then select Manage guests to add people."
          )}
        </p>
      </header>
      <form
        className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          save([
            ...tables,
            {
              name: String(data.get("name")).trim(),
              number: Number(data.get("seats")),
              people: [],
            },
          ]);
          form.reset();
          form.querySelector("input")?.focus();
        }}
      >
        <h2 className="font-semibold text-lg">New table</h2>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_8rem_auto] sm:items-end">
          <label className="text-sm font-medium min-w-0">
            Table name (optional)
            <input className={field} name="name" placeholder="e.g. Family" />
          </label>
          <label className="text-sm font-medium min-w-0">
            Seats
            <input
              className={field}
              name="seats"
              type="number"
              min="1"
              step="1"
              required
              placeholder="e.g. 8"
            />
          </label>
          <button className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-teal-800 px-5 font-semibold text-white hover:bg-teal-900">
            <Plus size={18} aria-hidden />
            Add table
          </button>
        </div>
      </form>
      {tables.length > 0 && <Tables tables={tables} setTables={save} />}
    </main>
  );
}
