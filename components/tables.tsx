"use client";

import { useState } from "react";
import type { Table } from "@/app/tables/page";
import People from "./people";
import Link from "next/link";
import { ChevronDown, Trash2, Users } from "lucide-react";

interface Props {
  tables: Table[];
  setTables: (v: Table[]) => void;
}

export default function Tables({ tables, setTables }: Props) {
  const [open, setOpen] = useState<number[]>([]);
  const populated = tables.flatMap((t, i) => (t.people.length ? [i] : []));
  const allOpen = populated.every((i) => open.includes(i));

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Your tables ({tables.length})</h2>
        {populated.length > 1 && (
          <button
            className="min-h-11 cursor-pointer text-sm font-medium underline underline-offset-4"
            onClick={() => setOpen(allOpen ? [] : populated)}
          >
            {allOpen ? "Hide all guest lists" : "Show all guest lists"}
          </button>
        )}
      </div>
      <div className="grid items-start gap-4 md:grid-cols-2">
        {tables.map((table, i) => {
          const title = table.name.trim() || "Table " + (i + 1);
          const count = table.people.length;
          const free = table.number - count;
          const expanded = open.includes(i);
          return (
            <article
              key={i}
              className="min-w-0 rounded-2xl border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold [overflow-wrap:anywhere]">
                  {title}
                </h3>
                <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-sm font-medium">
                  {free > 0
                    ? free + " open"
                    : free === 0
                      ? "Full"
                      : -free + " over capacity"}
                </span>
              </div>
              <p className="mt-3 text-sm">
                {count} of {table.number} seats filled
              </p>
              <div
                aria-hidden
                className="mt-2 mb-5 h-2 overflow-hidden rounded-full bg-muted"
              >
                <div
                  className="h-full rounded-full bg-teal-600"
                  style={{
                    width: Math.min(100, (count / table.number) * 100) + "%",
                  }}
                />
              </div>
              <Link
                href={"/tables/" + i}
                aria-label={"Manage guests and edit " + title}
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary font-medium text-primary-foreground hover:opacity-90"
              >
                <Users size={17} aria-hidden />
                Manage guests
              </Link>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-sm">
                {count > 0 && (
                  <button
                    aria-expanded={expanded}
                    className="flex min-h-11 cursor-pointer items-center gap-1 hover:underline"
                    onClick={() =>
                      setOpen(
                        expanded ? open.filter((n) => n !== i) : [...open, i],
                      )
                    }
                  >
                    {expanded ? "Hide guests" : "Show guests"}
                    <ChevronDown
                      aria-hidden
                      size={16}
                      className={expanded ? "rotate-180" : ""}
                    />
                  </button>
                )}
                <button
                  aria-label={"Delete " + title}
                  className="ml-auto flex min-h-11 cursor-pointer items-center gap-2 px-2 text-destructive hover:underline"
                  onClick={() => {
                    if (
                      !window.confirm(
                        "Delete “" +
                          title +
                          "” and its guest list? This cannot be undone.",
                      )
                    )
                      return;
                    setOpen(
                      open
                        .filter((n) => n !== i)
                        .map((n) => (n > i ? n - 1 : n)),
                    );
                    setTables(tables.filter((_, n) => n !== i));
                  }}
                >
                  <Trash2 size={16} aria-hidden />
                  Delete
                </button>
              </div>
              {expanded && (
                <div className="rounded-lg bg-muted p-3 [overflow-wrap:anywhere]">
                  <People people={table.people} />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
