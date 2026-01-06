import { Table } from "./components/Table/Table";
import { BadgeCheck, BadgeAlert, BadgeInfo, MoreHorizontal } from "lucide-react";

interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Inactive" | "Pending";
  lastLogin: string;
}

const USERS: User[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "Active", lastLogin: "2025-10-25" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Editor", status: "Inactive", lastLogin: "2025-09-12" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "Viewer", status: "Active", lastLogin: "2025-10-20" },
  { id: 4, name: "Diana Prince", email: "diana@example.com", role: "Admin", status: "Pending", lastLogin: "2025-10-28" },
  { id: 5, name: "Evan Wright", email: "evan@example.com", role: "Editor", status: "Active", lastLogin: "2025-10-22" },
  { id: 6, name: "Fiona Gallagher", email: "fiona@example.com", role: "Viewer", status: "Inactive", lastLogin: "2025-08-30" },
  { id: 7, name: "George Harris", email: "george@example.com", role: "Admin", status: "Active", lastLogin: "2025-11-01" },
  { id: 8, name: "Hannah Martin", email: "hannah@example.com", role: "Editor", status: "Pending", lastLogin: "2025-10-29" },
  { id: 9, name: "Ian Clark", email: "ian@example.com", role: "Viewer", status: "Active", lastLogin: "2025-10-15" },
  { id: 10, name: "Julia Lewis", email: "julia@example.com", role: "Admin", status: "Inactive", lastLogin: "2025-09-01" },
  { id: 11, name: "Kevin Walker", email: "kevin@example.com", role: "Editor", status: "Active", lastLogin: "2025-11-05" },
  { id: 12, name: "Laura Hall", email: "laura@example.com", role: "Viewer", status: "Pending", lastLogin: "2025-11-02" },
  { id: 13, name: "Michael Young", email: "michael@example.com", role: "Admin", status: "Active", lastLogin: "2025-11-08" },
  { id: 14, name: "Natalie Allen", email: "natalie@example.com", role: "Editor", status: "Inactive", lastLogin: "2025-09-20" },
  { id: 15, name: "Oliver Scott", email: "oliver@example.com", role: "Viewer", status: "Active", lastLogin: "2025-11-03" },
  { id: 16, name: "Paula King", email: "paula@example.com", role: "Admin", status: "Pending", lastLogin: "2025-10-27" },
  { id: 17, name: "Quinn Baker", email: "quinn@example.com", role: "Editor", status: "Active", lastLogin: "2025-11-06" },
  { id: 18, name: "Rachel Green", email: "rachel@example.com", role: "Viewer", status: "Inactive", lastLogin: "2025-08-15" },
  { id: 19, name: "Steve Rogers", email: "steve@example.com", role: "Admin", status: "Active", lastLogin: "2025-11-09" },
  { id: 20, name: "Tony Stark", email: "tony@example.com", role: "Editor", status: "Pending", lastLogin: "2025-11-10" },
];

function StatusBadge({ status }: { status: User["status"] }) {
  const styles = {
    Active: "bg-green-100 text-green-700 border-green-200",
    Inactive: "bg-neutral-100 text-neutral-600 border-neutral-200",
    Pending: "bg-amber-100 text-amber-700 border-amber-200",
  };

  const icons = {
    Active: <BadgeCheck className="w-3 h-3" />,
    Inactive: <BadgeAlert className="w-3 h-3" />,
    Pending: <BadgeInfo className="w-3 h-3" />,
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-neutral-50 p-8 font-sans text-neutral-900">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Team Members</h1>
          <p className="text-neutral-500">
            A reusable, industrial-grade table component demonstration.
          </p>
        </div>

        <Table data={USERS} defaultSort={{ key: "name", direction: "asc" }}>
          
          <Table.Column 
            field="name" 
            header="Full Name" 
            sortable 
            render={(row) => (
              <div>
                <div className="font-medium text-neutral-900">{row.name}</div>
                <div className="text-xs text-neutral-500">{row.email}</div>
              </div>
            )}
          />

          <Table.Column 
            field="role" 
            header="Role" 
            sortable 
            filter 
            render={(row) => (
              <span className="inline-flex items-center px-2 py-1 rounded-md bg-neutral-100 text-xs font-medium text-neutral-600">
                {row.role}
              </span>
            )}
          />

          <Table.Column 
            field="status" 
            header="Status" 
            sortable 
            render={(row) => <StatusBadge status={row.status} />}
          />

          <Table.Column 
            field="lastLogin" 
            header="Last Login" 
            sortable 
            className="text-neutral-500 tabular-nums"
          />

          <Table.Column 
            header="Actions" 
            className="w-[50px]"
            render={() => (
              <button className="p-2 hover:bg-neutral-100 rounded-md transition-colors text-neutral-400 hover:text-neutral-900">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            )} 
          />
          
        </Table>

      </div>
    </div>
  );
}

export default App;