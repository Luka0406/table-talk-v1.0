'use client'

import { useEffect, useState } from "react";

import { Table } from "@/app/tables/page"
import People from "./people";
import Link from "next/link";
import { Button, Separator } from "@base-ui/react";
import { ChevronsUpDown, Badge, Users, ChevronDown, Trash2, Pencil } from "lucide-react";
import { Card, CardHeader, CardDescription, CardTitle, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";

interface Props {
    tables: Table[];
    setTables: (v: Table[]) => void;
}

export default function Tables({tables, setTables }: Props) {
    const [collapse, setCollapse] = useState<Boolean[]>([]);
    const [collapseState, setCollapseState] = useState<Boolean | null>(false)

    useEffect(() => {
        setCollapse(Array(tables.length).fill(false))
    }, [tables])

    const handleDelete = (index: number) => {
        const newTables = tables.filter((_, i) => index != i)

        setTables(newTables)

        localStorage.setItem("tables", JSON.stringify(newTables))
    }

    const handleCollapseChange = (index: number) => {
        const newCollapse = collapse.map((v, i) => (i == index ? !v : v));
        setCollapse(newCollapse);
        
        if(newCollapse.every(v => v))
            setCollapseState(true);
        else if(newCollapse.every(v => !v)) 
            setCollapseState(false);
        else
            setCollapseState(null);
    }

    const handleCollapseAll = () => {
        if(collapseState == true) 
            setCollapse(Array(tables.length).fill(false))
        else if(collapseState == false)
            setCollapse(Array(tables.length).fill(true))

        if(setCollapse != null)
            setCollapseState(!collapseState)
    }
    
    

    return (
        <div className="space-y-4">

            {/* COLLAPSE ALL */}
            <div className="flex justify-end">
                <Button
                    className="border bg-background text-foreground hover:bg-muted px-3 py-2 text-sm rounded-md"
                    onClick={handleCollapseAll}
                    disabled={collapseState == null}
                >
                    <ChevronsUpDown className="mr-2 h-4 w-4 inline" />
                    Collapse all people
                </Button>
            </div>

            {/* TABLE CARDS */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tables.map((table, index) => (
                    <Card key={"table-" + index} className="overflow-hidden">

                        <CardHeader className="pb-3">
                            <div className="flex items-start justify-between gap-2">
                                <div className="space-y-1">
                                    <CardDescription>
                                        Table {index + 1}
                                    </CardDescription>

                                    <CardTitle className="text-xl">
                                        {table.name}
                                    </CardTitle>
                                </div>

                                <Badge className="bg-secondary text-secondary-foreground">
                                    {table.people.length}/{table.number} seats
                                </Badge>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-4">

                            {/* CAPACITY */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">
                                        Occupancy
                                    </span>
                                    <span className="font-medium">
                                        {Math.round(
                                            (table.people.length / table.number) * 100
                                        )}%
                                    </span>
                                </div>

                                <Progress
                                    value={(table.people.length / table.number) * 100}
                                />
                            </div>

                            {/* PEOPLE */}
                            <Button
                                className="w-full cursor-pointer border bg-background text-foreground hover:bg-muted rounded-md px-3 py-2"
                                onClick={() => handleCollapseChange(index)}
                            >
                                <Users className="mr-2 h-4 w-4 inline" />
                                {collapse[index] == true
                                    ? "Hide people"
                                    : "Show people"}

                                <ChevronDown
                                    className={`ml-auto h-4 w-4 inline transition-transform ${
                                        collapse[index] == true ? "rotate-180" : ""
                                    }`}
                                />
                            </Button>

                            <div
                                className={
                                    collapse[index] == true ? "block" : "hidden"
                                }
                            >
                                <div className="rounded-lg bg-muted/50 p-3">
                                    <People people={table.people} />
                                </div>
                            </div>

                            <Separator />

                            {/* ACTIONS */}
                            <div className="flex items-center gap-2">
                                <Button
                                    className="flex-1 cursor-pointer rounded-md bg-destructive text-destructive-foreground hover:bg-destructive/90 px-3 py-2"
                                    onClick={() => handleDelete(index)}
                                >
                                    <Trash2 className="mr-2 h-4 w-4 inline" />
                                    Delete
                                </Button>

                                <Button
                                    className="flex-1 cursor-pointer rounded-md bg-primary text-primary-foreground hover:bg-primary/90 px-3 py-2"
                                >
                                    <Link href={"/tables/" + index}>
                                        <Pencil className="mr-2 h-4 w-4 inline" />
                                        Edit
                                    </Link>
                                </Button>
                            </div>

                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );

}