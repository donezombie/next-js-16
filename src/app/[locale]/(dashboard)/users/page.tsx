"use client";

import { useState } from "react";
import { Plus, Shield, Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { UserForm, type UserFormValues } from "@/components/forms/user-form";

// ─── Types ────────────────────────────────────────────────────────────────────

type User = UserFormValues & { id: number };

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [open, setOpen] = useState(false);

  function handleAdd(values: UserFormValues) {
    setUsers((prev) => [...prev, { ...values, id: Date.now() }]);
    setOpen(false);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Users</h1>
          <p className="text-slate-500 mt-1">Manage your application users.</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 size-4" />
          Add User
        </Button>
      </div>

      {/* List */}
      {users.length === 0 ? (
        <div className="rounded-lg border bg-white p-12 text-center shadow-sm">
          <p className="text-slate-400">No users yet.</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => setOpen(true)}
          >
            <Plus className="mr-2 size-4" />
            Add your first user
          </Button>
        </div>
      ) : (
        <div className="rounded-lg border bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Age</th>
                <th className="px-4 py-3">Country</th>
                <th className="px-4 py-3">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-800">
                    {user.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{user.age}</td>
                  <td className="px-4 py-3 text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Globe className="size-3.5 text-slate-400" />
                      {user.country?.label ?? "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {user.isAdmin ? (
                      <Badge className="gap-1">
                        <Shield className="size-3" />
                        Admin
                      </Badge>
                    ) : (
                      <Badge variant="secondary">User</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add User Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add User</DialogTitle>
            <DialogDescription>
              Fill in the details below to create a new user.
            </DialogDescription>
          </DialogHeader>
          <UserForm
            onSubmit={handleAdd}
            onCancel={() => setOpen(false)}
            submitLabel="Add User"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
