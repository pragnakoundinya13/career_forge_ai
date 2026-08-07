import type { Metadata } from "next";

import { JobListingBoard } from "@/components/jobs/JobListingBoard";

export const metadata: Metadata = {
  title: "Jobs",
};

export default function JobsPage() {
  return <JobListingBoard />;
}
