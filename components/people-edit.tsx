import { useRef, useState } from "react";

import { Person } from "./people";
import { Table } from "@/app/tables/page";
import { Badge, Plus, Trash, User, Users } from "lucide-react";
import { Input, Button } from "@base-ui/react";
import { Label } from "./ui/label";

export default function PeopleEdit({ people, id, setTable } : { people: Person[], id: number, setTable: (t: Table) => void }) {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    const firstNameRef = useRef<HTMLInputElement>(null);

    const handleAddPerson = () => {
        const data = localStorage.getItem("tables");

        if(!data) return;

        const p = [...people, { firstName, lastName }];
        const tables: Table[] = JSON.parse(data);

        if(tables[id].people.length >= tables[id].number) return alert("There is no free seats at this table!");
        
        tables[id].people = p;

        localStorage.setItem("tables", JSON.stringify(tables))
        setTable(tables[id])

        setFirstName("");
        setLastName("");

        firstNameRef.current?.focus();
    }

    const handleDelete = (index: number) => {
        const data = localStorage.getItem("tables");

        if(!data) return;

        const p: Person[] = people.filter((v, i) => i != index);
        const tables: Table[] = JSON.parse(data);
        
        tables[id].people = p;

        localStorage.setItem("tables", JSON.stringify(tables))
        setTable(tables[id])
    }



    
    return (
        <div className="space-y-6">

            {/* ADD PERSON */}
            <div className="rounded-xl border bg-muted/30 p-4 space-y-4">
                <div>
                    <h3 className="font-semibold">Add a person</h3>
                    <p className="text-sm text-muted-foreground">
                        Enter the first and last name of the person.
                    </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">

                    <div className="space-y-2">
                        <Label htmlFor="firstName">First name</Label>
                        <Input
                            ref={firstNameRef}
                            id="firstName"
                            type="text"
                            name="firstName"
                            placeholder="John"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value.trim())}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="lastName">Last name</Label>
                        <Input
                            id="lastName"
                            type="text"
                            name="lastName"
                            placeholder="Smith"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value.trim())}
                        />
                    </div>

                    <Button
                        className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md"
                        onClick={handleAddPerson}
                    >
                        <Plus className="mr-2 h-4 w-4 inline" />
                        Add Person
                    </Button>

                </div>
            </div>

            {/* PEOPLE LIST */}
            <div className="space-y-3">

                <div className="flex items-center justify-between">
                    <h3 className="font-semibold">People</h3>

                    <Badge className="bg-secondary text-secondary-foreground">
                        {people.length} people
                    </Badge>
                </div>

                {people.length > 0 ? (
                    <div className="divide-y rounded-xl border">
                        {people.map((person, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between gap-3 p-3 transition-colors hover:bg-muted/50"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                        <User className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <p className="font-medium">
                                            {person.firstName} {person.lastName}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Person #{index + 1}
                                        </p>
                                    </div>
                                </div>

                                <Button
                                    className="rounded-md p-2 text-destructive hover:bg-destructive/10"
                                    onClick={() => handleDelete(index)}
                                >
                                    <Trash className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-xl border border-dashed py-10 text-center">
                        <Users className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                        <p className="font-medium">No people yet</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Add the first person using the form above.
                        </p>
                    </div>
                )}

            </div>
        </div>
    );

}