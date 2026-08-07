"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Pencil,
  Trash2,
  Plus,
  RotateCcw,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface DeadlineItem {
  id: string;
  title: string;
  dueDate: string;
  daysRemaining: number;
  priority: "Urgent" | "Upcoming" | "Normal";
  completed: boolean;
  notes?: string;
}

const initialDeadlines: DeadlineItem[] = [
  {
    id: "1",
    title: "DBMS Placement Assignment",
    dueDate: "Aug 08, 2026",
    daysRemaining: 2,
    priority: "Urgent",
    completed: false,
    notes: "Complete indexing & B-Tree query optimization report.",
  },
  {
    id: "2",
    title: "System Design Mock Evaluation",
    dueDate: "Aug 12, 2026",
    daysRemaining: 6,
    priority: "Upcoming",
    completed: false,
    notes: "Review Distributed Rate Limiting architecture notes.",
  },
  {
    id: "3",
    title: "ATS Resume Keyword Review",
    dueDate: "Aug 05, 2026",
    daysRemaining: 0,
    priority: "Normal",
    completed: true,
    notes: "Optimized technical skills keywords for Next.js & Supabase.",
  },
];

export function DeadlineManager() {
  const [deadlines, setDeadlines] = useState<DeadlineItem[]>(initialDeadlines);
  const [editingItem, setEditingItem] = useState<DeadlineItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [newPriority, setNewPriority] = useState<"Urgent" | "Upcoming" | "Normal">("Upcoming");

  function handleToggleComplete(id: string) {
    setDeadlines((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  }

  function handleSnooze(id: string) {
    setDeadlines((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              daysRemaining: item.daysRemaining + 1,
              dueDate: `Aug ${8 + item.daysRemaining + 1}, 2026`,
            }
          : item
      )
    );
  }

  function handleDelete(id: string) {
    setDeadlines((prev) => prev.filter((item) => item.id !== id));
  }

  function handleAddDeadline(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newItem: DeadlineItem = {
      id: Date.now().toString(),
      title: newTitle,
      dueDate: newDueDate || "Aug 15, 2026",
      daysRemaining: 7,
      priority: newPriority,
      completed: false,
    };

    setDeadlines((prev) => [newItem, ...prev]);
    setNewTitle("");
    setNewDueDate("");
    setIsAdding(false);
  }

  function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingItem) return;

    setDeadlines((prev) =>
      prev.map((item) => (item.id === editingItem.id ? editingItem : item))
    );
    setEditingItem(null);
  }

  return (
    <section className="rounded-xl border border-outline-variant bg-surface-container p-5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between border-b border-outline-variant/60 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded bg-primary/10 text-primary font-bold">
            <Clock className="size-4" />
          </div>
          <h2 className="text-label-md font-bold text-on-surface">Interactive Deadline Manager</h2>
        </div>
        <Button size="sm" variant="outline" onClick={() => setIsAdding(true)}>
          <Plus className="size-3.5" />
          Add Deadline
        </Button>
      </div>

      {/* Add Form Drawer Inline */}
      {isAdding && (
        <form onSubmit={handleAddDeadline} className="mb-4 space-y-3 rounded-lg border border-primary/40 bg-primary/5 p-4 animate-in fade-in">
          <div className="flex items-center justify-between text-label-sm font-bold text-primary">
            <span>Create New Placement Deadline</span>
            <button type="button" onClick={() => setIsAdding(false)}>
              <X className="size-4" />
            </button>
          </div>
          <Input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Assignment or Task Name..."
            required
            className="bg-surface"
          />
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="date"
              value={newDueDate}
              onChange={(e) => setNewDueDate(e.target.value)}
              className="bg-surface"
            />
            <select
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value as any)}
              className="rounded-md border border-input bg-surface px-3 text-label-sm text-on-surface outline-none"
            >
              <option value="Urgent">Urgent Priority</option>
              <option value="Upcoming">Upcoming Priority</option>
              <option value="Normal">Normal Priority</option>
            </select>
          </div>
          <Button type="submit" size="sm" className="w-full">
            Save Deadline
          </Button>
        </form>
      )}

      {/* Deadlines List */}
      <div className="flex flex-col gap-3">
        {deadlines.map((item) => {
          const isUrgent = item.priority === "Urgent" && !item.completed;
          const isUpcoming = item.priority === "Upcoming" && !item.completed;

          return (
            <div
              key={item.id}
              className={cn(
                "flex flex-col gap-3 rounded-xl border p-4 transition-all",
                item.completed
                  ? "border-outline-variant/50 bg-surface-container-low opacity-75"
                  : isUrgent
                    ? "border-rose-500/40 bg-rose-500/5 shadow-[0_0_12px_rgba(244,63,94,0.15)]"
                    : isUpcoming
                      ? "border-amber-500/40 bg-amber-500/5"
                      : "border-outline-variant bg-surface-container-low"
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <button
                    onClick={() => handleToggleComplete(item.id)}
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                      item.completed
                        ? "border-emerald-500 bg-emerald-500 text-on-primary"
                        : "border-outline-variant bg-surface"
                    )}
                  >
                    {item.completed && <Check className="size-3" />}
                  </button>

                  <div>
                    <h3
                      className={cn(
                        "text-label-md font-bold transition-colors",
                        item.completed ? "text-on-surface-variant line-through" : "text-on-surface"
                      )}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-body-sm text-on-surface-variant">
                      Due: {item.dueDate} •{" "}
                      {item.completed ? (
                        <span className="text-emerald-400 font-semibold">Completed</span>
                      ) : (
                        <span>Due in {item.daysRemaining} Days</span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {isUrgent && (
                    <span className="inline-flex items-center gap-1 rounded bg-rose-500/10 px-2 py-0.5 text-[10px] font-bold text-rose-400 border border-rose-500/20">
                      <span className="size-1.5 rounded-full bg-rose-400 animate-pulse" />
                      Urgent
                    </span>
                  )}

                  {isUpcoming && (
                    <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-400 border border-amber-500/20">
                      Upcoming
                    </span>
                  )}
                </div>
              </div>

              {/* Actions Bar */}
              <div className="flex items-center justify-between border-t border-outline-variant/40 pt-2 text-[11px]">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingItem(item)}
                    className="flex items-center gap-1 text-on-surface-variant hover:text-primary transition-colors"
                  >
                    <Pencil className="size-3" />
                    Edit
                  </button>

                  {!item.completed && (
                    <button
                      onClick={() => handleSnooze(item.id)}
                      className="flex items-center gap-1 text-on-surface-variant hover:text-amber-400 transition-colors"
                    >
                      <RotateCcw className="size-3" />
                      Snooze (+1d)
                    </button>
                  )}
                </div>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="flex items-center gap-1 text-on-surface-variant hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="size-3" />
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-xl border border-outline-variant bg-surface-container-high p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h3 className="text-label-lg font-bold text-on-surface">Edit Deadline</h3>
              <button onClick={() => setEditingItem(null)}>
                <X className="size-4 text-on-surface-variant" />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-3">
              <Input
                value={editingItem.title}
                onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                required
                className="bg-surface"
              />
              <Input
                value={editingItem.dueDate}
                onChange={(e) => setEditingItem({ ...editingItem, dueDate: e.target.value })}
                required
                className="bg-surface"
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setEditingItem(null)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
