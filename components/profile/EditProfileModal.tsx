"use client";

import { useState } from "react";
import { X, Check, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface StudentProfileData {
  name: string;
  degree: string;
  email: string;
  location: string;
  gpa: number;
  coursework: string[];
  skills: {
    category: string;
    items: { name: string; strong?: boolean }[];
  }[];
  portfolio: { label: string; url: string }[];
}

interface EditProfileModalProps {
  open: boolean;
  onClose: () => void;
  initialData: StudentProfileData;
  onSave: (updated: StudentProfileData) => void;
}

export function EditProfileModal({
  open,
  onClose,
  initialData,
  onSave,
}: EditProfileModalProps) {
  const [formData, setFormData] = useState<StudentProfileData>(initialData);
  const [courseworkInput, setCourseworkInput] = useState(
    initialData.coursework.join(", ")
  );

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const updatedCoursework = courseworkInput
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);

    const updated: StudentProfileData = {
      ...formData,
      coursework: updatedCoursework,
    };

    onSave(updated);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-xl border border-outline-variant bg-surface-container-high shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4">
          <h2 className="text-headline-sm font-bold text-on-surface">Edit Candidate Profile</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Full Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-surface"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Degree & Major</Label>
              <Input
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                required
                className="bg-surface"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Location</Label>
              <Input
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                className="bg-surface"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="label-caps text-label-md text-on-surface-variant">Cumulative GPA</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                max="4"
                value={formData.gpa}
                onChange={(e) => setFormData({ ...formData, gpa: parseFloat(e.target.value) || 0 })}
                required
                className="bg-surface"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="label-caps text-label-md text-on-surface-variant">
              Key Coursework (comma-separated)
            </Label>
            <Input
              value={courseworkInput}
              onChange={(e) => setCourseworkInput(e.target.value)}
              placeholder="Data Structures, Operating Systems, Web Architecture"
              className="bg-surface"
            />
          </div>

          <div className="border-t border-outline-variant pt-4 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              <Save className="size-4" />
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
