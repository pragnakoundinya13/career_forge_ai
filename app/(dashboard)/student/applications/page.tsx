import type { Metadata } from "next";
import { ApplicationTracker } from "@/components/applications/ApplicationTracker";

export const metadata: Metadata = {
  title: "Application Tracker",
  description: "Track your placement job applications and interview schedules.",
};

export default function ApplicationsPage() {
  return <ApplicationTracker />;
}
