export interface Person {
  firstName: string;
  lastName: string;
}

export default function People({ people }: { people: Person[] }) {
  return (
    <div>
      {people.map((person, index) => (
        <div key={"person-" + index}>
          <p>
            {person.firstName} {person.lastName}
          </p>
        </div>
      ))}
    </div>
  );
}
