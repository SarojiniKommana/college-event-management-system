import { QrCode } from "lucide-react";

interface Student {
  name: string;
  collegeId: string;
}

interface Event {
  id: string;
  title: string;
}

interface Props {
  student: Student;
  events: Event[];
}

const CollegeEntryPass = ({ student, events }: Props) => {
  return (
    <div className="bg-card p-6 rounded-xl border space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">{student.name}</h2>
          <p className="text-muted-foreground">ID: {student.collegeId}</p>
        </div>
        <QrCode className="w-16 h-16 text-primary" />
      </div>

      <div>
        <h3 className="font-semibold mb-2">Registered Events</h3>
        <ul className="list-disc ml-6">
          {events.map((event) => (
            <li key={event.id}>{event.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CollegeEntryPass;
