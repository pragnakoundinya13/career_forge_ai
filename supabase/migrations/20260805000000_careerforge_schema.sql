-- ====================================================================
-- CareerForge AI - Complete Supabase PostgreSQL Database Migration
-- Includes: ENUMs, Tables, Constraints, RLS Security, Triggers, Indexes & Seed Data
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. ENUM TYPES
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('STUDENT', 'ADMIN');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE employment_type AS ENUM ('Full-time', 'Contract', 'Internship');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE application_status AS ENUM ('Applied', 'Under Review', 'Interviewing', 'Offered', 'Rejected');
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 3. TABLES DEFINITION

-- A. PROFILES (Extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    role user_role NOT NULL DEFAULT 'STUDENT',
    avatar_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- B. STUDENT PROFILES (1:1 with profiles for student metrics)
CREATE TABLE IF NOT EXISTS public.student_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
    headline TEXT DEFAULT 'Software Engineering Student',
    university TEXT NOT NULL DEFAULT 'State Institute of Technology',
    degree TEXT NOT NULL DEFAULT 'B.S. Computer Science',
    graduation_year INTEGER DEFAULT 2026,
    semesters_remaining INTEGER DEFAULT 2,
    gpa NUMERIC(3,2) CHECK (gpa >= 0.0 AND gpa <= 10.0) DEFAULT 3.85,
    skills TEXT[] DEFAULT ARRAY['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL'],
    readiness_score INTEGER CHECK (readiness_score >= 0 AND readiness_score <= 100) DEFAULT 88,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- C. COMPANIES
CREATE TABLE IF NOT EXISTS public.companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    logo_url TEXT,
    website TEXT,
    description TEXT,
    location TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- D. JOBS (Placement Drive Listings)
CREATE TABLE IF NOT EXISTS public.jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    location TEXT NOT NULL,
    employment_type employment_type NOT NULL DEFAULT 'Full-time',
    salary_min NUMERIC(12,2) NOT NULL DEFAULT 0,
    salary_max NUMERIC(12,2) NOT NULL DEFAULT 0,
    skills_required TEXT[] NOT NULL DEFAULT '{}',
    summary TEXT NOT NULL,
    responsibilities TEXT[] DEFAULT '{}',
    requirements TEXT[] DEFAULT '{}',
    benefits TEXT[] DEFAULT '{}',
    is_active BOOLEAN NOT NULL DEFAULT true,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- E. RESUMES
CREATE TABLE IF NOT EXISTS public.resumes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    file_url TEXT,
    ats_score INTEGER CHECK (ats_score >= 0 AND ats_score <= 100) DEFAULT 85,
    parsed_keywords TEXT[] DEFAULT '{}',
    missing_keywords TEXT[] DEFAULT '{}',
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- F. COVER LETTERS
CREATE TABLE IF NOT EXISTS public.cover_letters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    job_id UUID REFERENCES public.jobs(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- G. APPLICATIONS
CREATE TABLE IF NOT EXISTS public.applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
    resume_id UUID REFERENCES public.resumes(id) ON DELETE SET NULL,
    cover_letter_id UUID REFERENCES public.cover_letters(id) ON DELETE SET NULL,
    status application_status NOT NULL DEFAULT 'Applied',
    notes TEXT,
    next_step TEXT,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT unique_student_job_application UNIQUE(student_id, job_id)
);

-- H. CHAT MESSAGES (AI Assistant History)
CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    sender_role TEXT NOT NULL CHECK (sender_role IN ('user', 'assistant')),
    message TEXT NOT NULL,
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. PERFORMANCE INDEXES
CREATE INDEX IF NOT EXISTS idx_jobs_company_id ON public.jobs(company_id);
CREATE INDEX IF NOT EXISTS idx_jobs_skills ON public.jobs USING GIN (skills_required);
CREATE INDEX IF NOT EXISTS idx_jobs_active_featured ON public.jobs(is_active, is_featured);
CREATE INDEX IF NOT EXISTS idx_student_skills ON public.student_profiles USING GIN (skills);

CREATE INDEX IF NOT EXISTS idx_applications_student ON public.applications(student_id);
CREATE INDEX IF NOT EXISTS idx_applications_job ON public.applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON public.applications(status);

CREATE INDEX IF NOT EXISTS idx_resumes_user ON public.resumes(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_user ON public.chat_messages(user_id);

-- 5. AUTOMATIC TIMESTAMPTZ TRIGGER FUNCTION
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER trigger_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trigger_student_profiles_updated_at BEFORE UPDATE ON public.student_profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trigger_companies_updated_at BEFORE UPDATE ON public.companies FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trigger_jobs_updated_at BEFORE UPDATE ON public.jobs FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trigger_resumes_updated_at BEFORE UPDATE ON public.resumes FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trigger_cover_letters_updated_at BEFORE UPDATE ON public.cover_letters FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trigger_applications_updated_at BEFORE UPDATE ON public.applications FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. HELPER FUNCTION: CHECK IF AUTHENTICATED USER IS ADMIN
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'ADMIN'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 7. ROW LEVEL SECURITY (RLS) POLICIES

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cover_letters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- A. PROFILES RLS
CREATE POLICY "Public profiles read for owner or admin"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- B. STUDENT PROFILES RLS
CREATE POLICY "Read student profiles"
    ON public.student_profiles FOR SELECT
    USING (user_id = auth.uid() OR public.is_admin());

CREATE POLICY "Manage own student profile"
    ON public.student_profiles FOR ALL
    USING (user_id = auth.uid());

-- C. COMPANIES RLS
CREATE POLICY "Authenticated read companies"
    ON public.companies FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Admin manage companies"
    ON public.companies FOR ALL
    USING (public.is_admin());

-- D. JOBS RLS
CREATE POLICY "Authenticated read jobs"
    ON public.jobs FOR SELECT
    TO authenticated
    USING (is_active = true OR public.is_admin());

CREATE POLICY "Admin write jobs"
    ON public.jobs FOR INSERT
    WITH CHECK (public.is_admin());

CREATE POLICY "Admin update jobs"
    ON public.jobs FOR UPDATE
    USING (public.is_admin());

CREATE POLICY "Admin delete jobs"
    ON public.jobs FOR DELETE
    USING (public.is_admin());

-- E. RESUMES & COVER LETTERS RLS
CREATE POLICY "Students manage own resumes"
    ON public.resumes FOR ALL
    USING (user_id = auth.uid() OR public.is_admin());

CREATE POLICY "Students manage own cover letters"
    ON public.cover_letters FOR ALL
    USING (user_id = auth.uid() OR public.is_admin());

-- F. APPLICATIONS RLS
CREATE POLICY "Students read own applications or Admin"
    ON public.applications FOR SELECT
    USING (student_id = auth.uid() OR public.is_admin());

CREATE POLICY "Students create own applications"
    ON public.applications FOR INSERT
    WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students update own applications or Admin"
    ON public.applications FOR UPDATE
    USING (student_id = auth.uid() OR public.is_admin());

CREATE POLICY "Students delete own applications"
    ON public.applications FOR DELETE
    USING (student_id = auth.uid());

-- G. CHAT MESSAGES RLS
CREATE POLICY "Students manage own chat messages"
    ON public.chat_messages FOR ALL
    USING (user_id = auth.uid());

-- 8. AUTOMATIC SUPABASE USER SIGNUP TRIGGER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, name, role)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', SPLIT_PART(NEW.email, '@', 1)),
        COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'STUDENT')
    );

    IF (NEW.raw_user_meta_data->>'role') IS NULL OR (NEW.raw_user_meta_data->>'role') = 'STUDENT' THEN
        INSERT INTO public.student_profiles (user_id)
        VALUES (NEW.id);
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger attached to auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ====================================================================
-- 9. SEED DATA (1 Admin, 1 Student, 1 Company, 2 Jobs, 1 Application)
-- ====================================================================

DO $$
DECLARE
    v_admin_id UUID := '00000000-0000-0000-0000-000000000001';
    v_student_id UUID := '00000000-0000-0000-0000-000000000002';
    v_company_id UUID;
    v_job1_id UUID;
    v_job2_id UUID;
    v_resume_id UUID;
BEGIN
    -- Seed Profiles (Bypassing auth.users for demo seed consistency)
    INSERT INTO public.profiles (id, email, name, role)
    VALUES 
        (v_admin_id, 'admin@university.edu', 'Dr. Placement Director', 'ADMIN'),
        (v_student_id, 'jane.doe@university.edu', 'Jane Doe', 'STUDENT')
    ON CONFLICT (id) DO NOTHING;

    -- Seed Student Metrics
    INSERT INTO public.student_profiles (user_id, headline, university, degree, graduation_year, gpa, skills, readiness_score)
    VALUES (
        v_student_id,
        'Aspiring Full Stack Engineer',
        'State Institute of Technology',
        'B.S. Computer Science',
        2026,
        3.88,
        ARRAY['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'TailwindCSS'],
        92
    )
    ON CONFLICT (user_id) DO NOTHING;

    -- Seed Company
    INSERT INTO public.companies (name, logo_url, website, description, location)
    VALUES (
        'Stripe Inc.',
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100',
        'https://stripe.com',
        'Financial infrastructure for the internet.',
        'San Francisco, CA'
    )
    RETURNING id INTO v_company_id;

    -- Seed Jobs
    IF v_company_id IS NOT NULL THEN
        INSERT INTO public.jobs (company_id, created_by, title, location, employment_type, salary_min, salary_max, skills_required, summary, responsibilities, requirements, is_featured)
        VALUES (
            v_company_id,
            v_admin_id,
            'Senior Frontend Engineer - Core UI',
            'San Francisco, CA (Hybrid)',
            'Full-time',
            160000,
            185000,
            ARRAY['React 19', 'TypeScript', 'Next.js', 'TailwindCSS'],
            'Engineers core payment dashboards and developer platforms using Next.js App Router.',
            ARRAY['Architect responsive dashboard components', 'Optimize web performance & LCP metrics', 'Collaborate with product designers'],
            ARRAY['3+ years experience with React & TypeScript', 'Demonstrated understanding of Web Performance & RSC', 'Strong API integration background'],
            true
        )
        RETURNING id INTO v_job1_id;

        INSERT INTO public.jobs (company_id, created_by, title, location, employment_type, salary_min, salary_max, skills_required, summary, responsibilities, requirements)
        VALUES (
            v_company_id,
            v_admin_id,
            'Full Stack Developer (Placement Drive)',
            'Remote',
            'Full-time',
            140000,
            165000,
            ARRAY['TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
            'Build end-to-end payment API integrations and microservices.',
            ARRAY['Develop REST and GraphQL endpoints', 'Optimize PostgreSQL queries and index strategies', 'Maintain CI/CD pipelines'],
            ARRAY['Degree in CS or related technical field', 'Proficiency in Node.js and SQL database design'],
            false
        )
        RETURNING id INTO v_job2_id;
    END IF;

    -- Seed Resume
    INSERT INTO public.resumes (user_id, title, file_url, ats_score, parsed_keywords, missing_keywords, is_primary)
    VALUES (
        v_student_id,
        'Jane_Doe_FullStack_Resume_2026.pdf',
        'https://careerforge.ai/docs/resumes/jane_doe_2026.pdf',
        92,
        ARRAY['React', 'TypeScript', 'Next.js', 'Node.js', 'TailwindCSS'],
        ARRAY['Docker', 'Redis'],
        true
    )
    RETURNING id INTO v_resume_id;

    -- Seed Application
    IF v_job1_id IS NOT NULL AND v_resume_id IS NOT NULL THEN
        INSERT INTO public.applications (student_id, job_id, resume_id, status, notes, next_step)
        VALUES (
            v_student_id,
            v_job1_id,
            v_resume_id,
            'Interviewing',
            'Cleared initial recruiter screen. Scheduled technical interview.',
            'Technical Architecture Interview on Aug 08, 2:00 PM PST'
        )
        ON CONFLICT (student_id, job_id) DO NOTHING;
    END IF;
END $$;
