'use client'

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

import { Table } from "../page"
import PeopleEdit from "@/components/people-edit"
import { Edit, Users } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button, Input, Separator } from "@base-ui/react"
import { Progress } from "@/components/ui/progress"

export default function TablePage() {
    const [name, setName] = useState("")
    const [number, setNumber] = useState(0)

    const [editName, setEditName] = useState(false)
    const [editNumber, setEditNumber] = useState(false)

    const params = useParams()
    const id = Number(params?.id)

    const [table, setTable] = useState<Table | null>(null)

    useEffect(() => {
        const data = localStorage.getItem("tables")

        if(!data) return;

        setTable(JSON.parse(data)[id])

        setName(JSON.parse(data)[id].name + "")
        setNumber(JSON.parse(data)[id].number)
        
    }, [])

    const handleNameUpdate = () => {
        const data = localStorage.getItem("tables");
        
        if(!data) return;

        const tables: Table[] = JSON.parse(data);

        tables[id].name = name;

        localStorage.setItem("tables", JSON.stringify(tables));
        setTable(tables[id]);

        setEditName(false)
    }

    const handleNumberUpdate = () => {
        const data = localStorage.getItem("tables");
        
        if(!data) return;

        const tables: Table[] = JSON.parse(data);

        if(tables[id].people.length > number) return alert("Sorry, but there won't be room at the table for everyone if you reduce the number of seats")

        tables[id].number = number;

        localStorage.setItem("tables", JSON.stringify(tables));
        setTable(tables[id]);

        setEditNumber(false);
    }

    if(!table) return <h2>Loading</h2>

    
    return (
        <main className="min-h-screen bg-background px-6 py-10">
            <div className="mx-auto max-w-4xl space-y-8">

                {/* HEADER */}
                <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                        Table Management / Table {id + 1}
                    </p>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Table Details
                    </h1>
                    <p className="text-muted-foreground">
                        Manage table information and assigned guests.
                    </p>
                </div>

                {/* TABLE INFORMATION */}
                <Card>
                    <CardHeader>
                        <CardTitle>Table Information</CardTitle>
                        <CardDescription>
                            View and edit your table settings.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-6">

                        {/* NAME */}
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="space-y-1">
                                <Label className="text-muted-foreground">
                                    Table name
                                </Label>
                                <h2 className="text-lg font-semibold">
                                    {table.name}
                                </h2>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button
                                    className="border bg-background text-foreground hover:bg-muted px-3 py-2 rounded-md"
                                    onClick={() => setEditName(true)}
                                    style={{ display: !editName ? "flex" : "none" }}
                                >
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit name
                                </Button>

                                <div
                                    className="w-full space-y-3 sm:w-auto"
                                    style={{ display: editName ? "block" : "none" }}
                                >
                                    <Input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />

                                    <div className="flex gap-2">
                                        <Button
                                            className="bg-primary text-primary-foreground hover:bg-primary/90 px-3 py-2 rounded-md"
                                            onClick={handleNameUpdate}
                                        >
                                            Apply changes
                                        </Button>

                                        <Button
                                            className="border bg-background text-foreground hover:bg-muted px-3 py-2 rounded-md"
                                            onClick={() => setEditName(false)}
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Separator />

                        {/* CHAIRS */}
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="space-y-1">
                                <Label className="text-muted-foreground">
                                    Number of chairs
                                </Label>
                                <h2 className="text-lg font-semibold">
                                    {table.number}
                                </h2>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button
                                    className="border bg-background text-foreground hover:bg-muted px-3 py-2 rounded-md"
                                    onClick={() => setEditNumber(true)}
                                    style={{ display: !editNumber ? "flex" : "none" }}
                                >
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit capacity
                                </Button>

                                <div
                                    className="w-full space-y-3 sm:w-auto"
                                    style={{ display: editNumber ? "block" : "none" }}
                                >
                                    <Input
                                        type="number"
                                        value={number}
                                        onChange={(e) => setNumber(Number(e.target.value))}
                                    />

                                    <div className="flex gap-2">
                                        <Button
                                            className="bg-primary text-primary-foreground hover:bg-primary/90 px-3 py-2 rounded-md"
                                            onClick={handleNumberUpdate}
                                        >
                                            Apply changes
                                        </Button>

                                        <Button
                                            className="border bg-background text-foreground hover:bg-muted px-3 py-2 rounded-md"
                                            onClick={() => setEditNumber(false)}
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </CardContent>
                </Card>

                {/* AVAILABILITY */}
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-sm text-muted-foreground">
                                    Occupancy
                                </p>
                                <h2 className="text-2xl font-bold">
                                    {table?.people.length}/{table?.number}
                                </h2>
                            </div>

                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <Users className="h-7 w-7" />
                            </div>
                        </div>

                        <div className="mt-4">
                            <Progress
                                value={(table.people.length / table.number) * 100}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* PEOPLE */}
                <Card>
                    <CardHeader>
                        <CardTitle>Assigned People</CardTitle>
                        <CardDescription>
                            Manage people assigned to this table.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <PeopleEdit
                            people={table.people}
                            id={id}
                            setTable={setTable}
                        />
                    </CardContent>
                </Card>

            </div>
        </main>
    );

}