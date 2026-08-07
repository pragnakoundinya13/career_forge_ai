import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/PageHeader";
import { ResumeAnalyzer } from "@/components/resumes/ResumeAnalyzer";

export const metadata: Metadata = {
  title: "Resume Analysis",
};

export default function ResumesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Resume Analysis"
        description="Upload your resume and check ATS alignment against a target job description."
      />
      <ResumeAnalyzer />
    </div>
  );
}
