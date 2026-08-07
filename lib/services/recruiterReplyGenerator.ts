/**
 * Async Recruiter Reply Generator connected to Gemini 2.5 Flash API endpoint
 */
export async function fetchRecruiterResponseAsync(options: {
  company: string;
  recruiterName?: string;
  recruiterTitle?: string;
  userQuery: string;
  userName?: string;
  roleTitle?: string;
  applicationStatus?: string;
  offerStatus?: string;
  chatHistory?: { sender: string; text: string }[];
}): Promise<string> {
  const {
    company,
    recruiterName = "Recruiter",
    recruiterTitle = "Talent Partner",
    userQuery,
    userName = "Pragna",
    roleTitle = "Software Engineering Candidate",
    applicationStatus = "Interviewing",
    offerStatus = "Pending",
    chatHistory = [],
  } = options;

  try {
    const res = await fetch("/api/recruiter/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        company,
        recruiterName,
        recruiterTitle,
        userName,
        roleTitle,
        applicationStatus,
        offerStatus,
        message: userQuery,
        chatHistory,
      }),
    });

    const json = await res.json();
    if (res.ok && json.success && json.data?.message) {
      return json.data.message;
    }
  } catch (err) {
    console.warn("[Recruiter Reply Fetch Warning]: Using fallback.", err);
  }

  // Fallback natural recruiter reply if offline
  return generateRecruiterResponse(company, userQuery);
}

export function generateRecruiterResponse(
  company: string,
  userQuery: string,
  acceptedOfferCompany?: string
): string {
  const query = userQuery.toLowerCase();

  // If offer is accepted for this company
  if (acceptedOfferCompany && acceptedOfferCompany.toLowerCase() === company.toLowerCase()) {
    if (query.includes("onboard") || query.includes("document") || query.includes("paperwork")) {
      return `Welcome aboard! Your background check and onboarding document packet have been uploaded to your candidate portal. Please submit your identity verification documents by next Friday.`;
    }
    if (query.includes("join") || query.includes("date") || query.includes("start")) {
      return `Your official joining date is September 01, 2026. Our HR operations team will send your laptop kit and welcome badge 5 days prior to day one.`;
    }
    return `We're thrilled to have you join ${company}! Let us know if you have any questions regarding onboarding, relocation, or equipment setup.`;
  }

  // Topic: Interview Schedule / Date
  if (query.includes("interview") || query.includes("date") || query.includes("schedule") || query.includes("time") || query.includes("when")) {
    if (company.toLowerCase().includes("google")) {
      return `Hi Pragna! Your Google technical interview is currently being scheduled with our Senior Engineering panel. We will issue calendar invites within 24-48 business hours.`;
    }
    if (company.toLowerCase().includes("palantir")) {
      return `Thanks for following up. Your Round 2 System Design interview with Palantir is confirmed for Friday at 10:00 AM PST. Please prepare distributed caching notes.`;
    }
    return `Thank you for reaching out. Our university recruiting team is coordinating interview slots with the engineering managers. You will receive an official update shortly!`;
  }

  // Topic: Salary / Offer / Compensation / CTC
  if (query.includes("offer") || query.includes("salary") || query.includes("ctc") || query.includes("package") || query.includes("pay")) {
    return `Great question! All campus placement compensation details, base pay breakdown, and signing bonus terms are detailed in your official Offer Letter. Feel free to review it under your Offers tab!`;
  }

  // Topic: Resume / Skills / Status
  if (query.includes("resume") || query.includes("status") || query.includes("review") || query.includes("result")) {
    return `Your candidate profile and technical project matrix have been reviewed by our hiring team. Your profile score ranked in the top 5% of campus candidates!`;
  }

  // Default natural recruiter follow-up
  return `Thank you for the message! Our ${company} talent acquisition team has received your query and we are actively tracking your application progress.`;
}
