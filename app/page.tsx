"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { Search, Table2 } from "lucide-react";
import { useState } from "react";
import { Table } from "./tables/page";
import VoiceInput from "@/components/voice-input";
import { normalizeName } from "@/lib/utils";

export default function HomePage() {
  const [name, setName] = useState("");
  const [matches, setMatches] = useState<number[] | null>(null);

  const updateName = (value: string) => {
    setName(value);
    setMatches(null);
  };

  const handleFind = () => {
    const query = normalizeName(name);
    if (!query) return;

    const tables: Table[] = JSON.parse(localStorage.getItem("tables") || "[]");
    const exact: number[] = [];
    const possible: number[] = [];
    const words = query.split(" ");

    tables.forEach((table, index) => {
      let partial = false;
      for (const person of table.people) {
        const first = normalizeName(person.firstName);
        const last = normalizeName(person.lastName);
        if (query === first + " " + last || query === last + " " + first) {
          exact.push(index + 1);
          return;
        }
        if (
          query === first ||
          query === last ||
          words.includes(first) ||
          words.includes(last)
        ) {
          partial = true;
        }
      }
      if (partial) possible.push(index + 1);
    });

    setMatches(exact.length ? exact : possible);
  };
  return (
    <main className="min-h-screen bg-muted/30 flex items-center justify-center p-6">
      <div className="w-full max-w-xl space-y-8">
        {/* HEADER */}

        {/* SEARCH */}
        <Card className="shadow-lg border-0">
          <CardContent className="p-6 space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium">Guest name</label>

              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Enter a first name, last name or both"
                  className="h-12"
                  value={name}
                  onChange={(e) => updateName(e.target.value)}
                />

                <VoiceInput onResult={updateName} />
              </div>
            </div>

            <Button
              className="w-full h-12"
              disabled={!name.trim()}
              onClick={handleFind}
            >
              <Search className="mr-2 h-4 w-4" />
              Find My Table
            </Button>
          </CardContent>
        </Card>

        {/* TABLE RESULT */}
        <Card className="border-2 border-dashed shadow-sm">
          <CardContent className="flex flex-col items-center justify-center py-10 text-center space-y-3">
            <div className="rounded-full bg-primary/10 p-4">
              <Table2 className="h-7 w-7 text-primary" />
            </div>
            <div role="status">
              {matches === null ? (
                <p>Search for a guest to see their table.</p>
              ) : matches.length === 0 ? (
                <p>
                  No matching guests found. Check the spelling and try again.
                </p>
              ) : (
                <>
                  <p>
                    {matches.length === 1
                      ? "Matching table"
                      : "Possible tables"}
                  </p>
                  <h2 className="text-4xl font-bold">{matches.join(", ")}</h2>
                </>
              )}
            </div>{" "}
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          Table Management System
        </p>
      </div>
    </main>
  );
}
