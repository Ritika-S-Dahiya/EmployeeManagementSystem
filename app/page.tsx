
"use client";

import { useState } from "react";

type Employee = {
  id: number;
  name: string;
  email: string;
  department: string;
  position: string;
};

const initialEmployees: Employee[] = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav@example.com",
    department: "IT",
    position: "Developer",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@example.com",
    department: "HR",
    position: "HR Executive",
  },
  {
    id: 3,
    name: "Rahul Mehta",
    email: "rahul@example.com",
    department: "Finance",
    position: "Accountant",
  },
  {
    id: 4,
    name: "Sneha Gupta",
    email: "sneha@example.com",
    department: "Marketing",
    position: "Marketing Executive",
  },
];

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("IT");
  const [position, setPosition] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  function saveEmployee(e: React.FormEvent) {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPosition = position.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPosition) {
      return;
    }

    const emailAlreadyExists = employees.some(
      (emp) =>
        emp.email.toLowerCase() === trimmedEmail.toLowerCase() &&
        emp.id !== editingId
    );

    if (emailAlreadyExists) {
      window.alert("This email address is already registered!");
      return;
    }

    if (editingId !== null) {
      setEmployees(
        employees.map((emp) =>
          emp.id === editingId
            ? {
                ...emp,
                name: trimmedName,
                email: trimmedEmail,
                department,
                position: trimmedPosition,
              }
            : emp
        )
      );

      setEditingId(null);
      window.alert("Employee details updated successfully!");
    } else {
      setEmployees([
        ...employees,
        {
          id: Date.now(),
          name: trimmedName,
          email: trimmedEmail,
          department,
          position: trimmedPosition,
        },
      ]);

      window.alert("Employee registered successfully!");
    }

    setName("");
    setEmail("");
    setDepartment("IT");
    setPosition("");
  }

  function editEmployee(emp: Employee) {
    setEditingId(emp.id);
    setName(emp.name);
    setEmail(emp.email);
    setDepartment(emp.department);
    setPosition(emp.position);
  }

  // Delete employee with name confirmation
  function deleteEmployee(employee: Employee) {
    if (
      window.confirm(
        `Are you sure you want to delete ${employee.name}?`
      )
    ) {
      setEmployees(
        employees.filter((emp) => emp.id !== employee.id)
      );

      window.alert("Employee deleted successfully!");
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setName("");
    setEmail("");
    setDepartment("IT");
    setPosition("");
  }

  const filteredEmployees = employees.filter((emp) =>
    `${emp.name} ${emp.email} ${emp.department} ${emp.position}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10 text-slate-800">
      <div className="max-w-6xl mx-auto">

        <header className="mb-8">
          <p className="text-blue-600 font-semibold text-sm">
            EMPLOYEE PORTAL
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            Employee Management System
          </h1>

          <p className="text-slate-500 mt-2">
            Manage your employee records in one place.
          </p>
        </header>

        {/* Dashboard Statistics */}

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <p className="text-slate-500 text-sm">
              Total Employees
            </p>
            <h2 className="text-3xl font-bold mt-2">
              {employees.length}
            </h2>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <p className="text-slate-500 text-sm">
              Departments
            </p>
            <h2 className="text-3xl font-bold mt-2">
              {new Set(employees.map((emp) => emp.department)).size}
            </h2>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <p className="text-slate-500 text-sm">
              Search Results
            </p>
            <h2 className="text-3xl font-bold mt-2">
              {filteredEmployees.length}
            </h2>
          </div>
        </section>

        {/* Registration and Update Form */}

        <section className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <h2 className="text-xl font-bold mb-5">
            {editingId !== null
              ? "Update Employee"
              : "Register New Employee"}
          </h2>

          <form
            onSubmit={saveEmployee}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              required
              className="border rounded-lg p-3 outline-blue-500"
              placeholder="Employee Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              required
              type="email"
              className="border rounded-lg p-3 outline-blue-500"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <select
              className="border rounded-lg p-3 outline-blue-500"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option>IT</option>
              <option>HR</option>
              <option>Finance</option>
              <option>Marketing</option>
              <option>Operations</option>
            </select>

            <input
              required
              className="border rounded-lg p-3 outline-blue-500"
              placeholder="Job Position"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            />

            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                {editingId !== null
                  ? "Save Changes"
                  : "Add Employee"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-slate-200 px-6 py-3 rounded-lg hover:bg-slate-300"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Employee Directory */}

        <section className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-5">
            <h2 className="text-xl font-bold">
              Employee Directory
            </h2>

            <input
              className="border rounded-lg p-3 outline-blue-500"
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-slate-500 text-sm">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Position</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="border-b hover:bg-slate-50"
                  >
                    <td className="p-3 font-medium">
                      {emp.name}
                    </td>

                    <td className="p-3">{emp.email}</td>
                    <td className="p-3">{emp.department}</td>
                    <td className="p-3">{emp.position}</td>

                    <td className="p-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => editEmployee(emp)}
                        className="text-blue-600 font-medium mr-3"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteEmployee(emp)}
                        className="text-red-600 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredEmployees.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="p-6 text-center text-slate-500"
                    >
                      No employees found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </main>
  );
}
