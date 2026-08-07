"use client";

import { useState } from "react";
import {
  Bell,
  Calendar,
  Clock,
  Check,
  Copy,
  Pencil,
  Trash2,
  Plus,
  Repeat,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface ReminderItem {
  id: string;
  title: string;
  timeStr: string;
  repeat: "None" | "Daily" | "Weekly";
  completed: boolean;
  notes?: string;
}

const initialReminders: ReminderItem[] = [
  {
    id: "r1",
    title: "OS Lab Submission",
    timeStr: "Tomorrow • 6 PM",
    repeat: "Daily",
    completed: false,
    notes: "Review semaphores & deadlock detection code.",
  },
  {
    id: "r2",
    title: "System Design Practice Session",
    timeStr: "Every Mon & Thu • 4 PM",
    repeat: "Weekly",
    completed: false,
    notes: "Focus on Redis pub/sub rate limiting architecture.",
  },
];

export function ReminderManager() {
  const [reminders, setReminders] = useState<ReminderItem[]>(initialReminders);
  const [editingItem, setEditingItem] = useState<ReminderItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newRepeat, setNewRepeat] = useState<"None" | "Daily" | "Weekly">("None");

  function handleToggleComplete(id: string) {
    setReminders((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  }

  function handleDuplicate(item: ReminderItem) {
    const dup: ReminderItem = {
      ...item,
      id: Date.now().toString(),
      title: `${item.title} (Copy)`,
    };
    setReminders((prev) => [...prev, dup]);
  }

  function handleDelete(id: string) {
    setReminders((prev) => prev.filter((item) => item.id !== id));
  }

  function handleAddReminder(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newItem: ReminderItem = {
      id: Date.now().toString(),
      title: newTitle,
      timeStr: newTime || "Tomorrow • 5 PM",
      repeat: newRepeat,
      completed: false,
    };

    setReminders((prev) => [newItem, ...prev]);
    setNewTitle("");
    setNewTime("");
    setIsAdding(false);
  }

  function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingItem) return;

    setReminders((prev) =>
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
            <Bell className="size-4" />
          </div>
          <h2 className="text-label-md font-bold text-on-surface">Reminder System</h2>
        </div>
        <Button size="sm" variant="outline" onClick={() => setIsAdding(true)}>
          <Plus className="size-3.5" />
          Schedule Reminder
        </Button>
      </div>

      {/* Add Inline Form */}
      {isAdding && (
        <form onSubmit={handleAddReminder} className="mb-4 space-y-3 rounded-lg border border-primary/40 bg-primary/5 p-4 animate-in fade-in">
          <div className="flex items-center justify-between text-label-sm font-bold text-primary">
            <span>Schedule New Reminder</span>
            <button type="button" onClick={() => setIsAdding(false)}>
              <X className="size-4" />
            </button>
          </div>
          <Input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Reminder Title..."
            required
            className="bg-surface"
          />
          <div className="grid grid-cols-2 gap-2">
            <Input
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              placeholder="e.g. Tomorrow • 6 PM"
              className="bg-surface"
            />
            <select
              value={newRepeat}
              onChange={(e) => setNewRepeat(e.target.value as any)}
              className="rounded-md border border-input bg-surface px-3 text-label-sm text-on-surface outline-none"
            >
              <option value="None">No Repeat</option>
              <option value="Daily">Repeat Daily</option>
              <option value="Weekly">Repeat Weekly</option>
            </select>
          </div>
          <Button type="submit" size="sm" className="w-full">
            Save Reminder
          </Button>
        </form>
      )}

      {/* Reminders List */}
      <div className="flex flex-col gap-3">
        {reminders.map((item) => (
          <div
            key={item.id}
            className={cn(
              "flex flex-col gap-2 rounded-xl border p-4 transition-all",
              item.completed
                ? "border-outline-variant/50 bg-surface-container-low opacity-70"
                : "border-outline-variant bg-surface-container-low hover:border-primary/40"
            )}
          >
            <div className="flex items-start justify-between gap-2">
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
                  <p className="mt-0.5 flex items-center gap-1.5 text-body-sm text-on-surface-variant">
                    <Clock className="size-3 text-primary" />
                    {item.timeStr}
                  </p>
                </div>
              </div>

              {item.repeat !== "None" && (
                <span className="inline-flex items-center gap-1 rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary border border-primary/20">
                  <Repeat className="size-3" />
                  {item.repeat}
                </span>
              )}
            </div>

            {/* Actions Bar */}
            <div className="flex items-center justify-between border-t border-outline-variant/40 pt-2 text-[11px] text-on-surface-variant">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setEditingItem(item)}
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <Pencil className="size-3" />
                  Edit
                </button>
                <button
                  onClick={() => handleDuplicate(item)}
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <Copy className="size-3" />
                  Duplicate
                </button>
              </div>

              <button
                onClick={() => handleDelete(item.id)}
                className="hover:text-rose-400 transition-colors flex items-center gap-1"
              >
                <Trash2 className="size-3" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-xl border border-outline-variant bg-surface-container-high p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h3 className="text-label-lg font-bold text-on-surface">Reschedule Reminder</h3>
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
                value={editingItem.timeStr}
                onChange={(e) => setEditingItem({ ...editingItem, timeStr: e.target.value })}
                required
                className="bg-surface"
              />
              <select
                value={editingItem.repeat}
                onChange={(e) => setEditingItem({ ...editingItem, repeat: e.target.value as any })}
                className="w-full rounded-md border border-input bg-surface p-2.5 text-body-sm text-on-surface outline-none"
              >
                <option value="None">No Repeat</option>
                <option value="Daily">Repeat Daily</option>
                <option value="Weekly">Repeat Weekly</option>
              </select>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setEditingItem(null)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Save Reminder
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
