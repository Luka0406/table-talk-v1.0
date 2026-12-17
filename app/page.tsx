
'use client'

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import {
    Search,
    Table2
} from "lucide-react";
import { useState } from "react";
import { Table } from "./tables/page";
import VoiceInput from "@/components/voice-input";
import { normalizeName } from "@/lib/utils";

export default function HomePage() {
    const [name, setName] = useState("");
    const [number, setNumber] = useState(-1);
    const [numbers, setNumbers] = useState<Number[]>([])

    const handleFind = () => {
        const load = localStorage.getItem("tables");

        if(!load) return;

        const data: Table[] = JSON.parse(load);
        const [part1, part2] = name.split(' ');

        const namePart1 = normalizeName(part1);
        const namePart2 = normalizeName(part2);

        console.log(namePart1, namePart2)

        let index = -1;

        for(const [i, table] of data.entries()) {
            for(const [_, person] of table.people.entries())
                if((normalizeName(person.firstName) == namePart1 && normalizeName(person.lastName) == namePart2) ||
                (normalizeName(person.firstName) == namePart2 && normalizeName(person.lastName) == namePart1)) 
                    index = i;
        }

        setNumber(index + 1);

        const tablesNums = []

        for(const [i, table] of data.entries()){
            for(const [_, person] of table.people.entries()){
                console.log(person, (person.firstName == part1 || person.lastName == part1) ||
                (person.firstName == part2 || person.lastName == part2))
                if((person.firstName == part1 || person.lastName == part1) ||
                (person.firstName == part2 || person.lastName == part2)) {
                    
                    tablesNums.push(i + 1);

                    console.log(i)
                }}
                   
                
            
            setNumbers(tablesNums)
        }

    }

    return (
        <main className="min-h-screen bg-muted/30 flex items-center justify-center p-6">

            <div className="w-full max-w-xl space-y-8">

                {/* HEADER */}
                

                {/* SEARCH */}
                <Card className="shadow-lg border-0">
                    <CardContent className="p-6 space-y-5">

                        <div className="space-y-2">
                            <label className="text-sm font-medium">
                                Full name
                            </label>

                            <div className="flex gap-2">
                                <Input
                                    type="text"
                                    placeholder="Enter your first and last name..."
                                    className="h-12"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />

                                
                                <VoiceInput onResult={setName} />
                            </div>
                        </div>

                        <Button className="w-full h-12" onClick={handleFind}>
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

                        <p className="text-sm font-medium text-muted-foreground">
                            YOUR TABLE NUMBER
                        </p>

                        <h2 className="text-6xl font-bold tracking-tight">
                            {number <= 0 ? '--' : number}
                        </h2>

                        <p className="text-xl">
                            Maybe at: {numbers.map((v, i) => (v + (i != numbers.length - 1 ? ", " : "")))}
                        </p>

                        <p className="text-sm text-muted-foreground">
                            Your assigned table will appear here.
                        </p>

                    </CardContent>
                </Card>

                <p className="text-center text-xs text-muted-foreground">
                    Table Management System
                </p>

            </div>
        </main>
    );
}
