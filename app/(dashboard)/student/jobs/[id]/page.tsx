import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/shared/PageHeader";
import { JobDetailView } from "@/components/jobs/JobDetailView";
import { getJobById, jobs } from "@/lib/fixtures/jobs";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) return { title: "Job Not Found" };
  return { title: `${job.title} at ${job.company}` };
}

export default async function JobDetailPage({ params }: Props) {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) notFound();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Job Details"
        description="Review the full job description and apply with your optimized resume."
      />
      <JobDetailView job={job} />
    </div>
  );
}
