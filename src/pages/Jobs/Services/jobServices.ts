
import { supabase } from '../../../lib/supabase'

// ==========================================
// TYPES
// ==========================================

export type EmploymentType =
  | 'full-time'
  | 'part-time'
  | 'internship'
  | 'contract'
  | 'freelance'

export type WorkplaceType = 'on-site' | 'remote' | 'hybrid'

export type ExperienceLevel =
  | 'entry-level'
  | 'associate'
  | 'mid-level'
  | 'senior'
  | 'executive'

export type JobStatus = 'draft' | 'open' | 'closed'

export type ApplicationStatus =
  | 'pending'
  | 'reviewed'
  | 'shortlisted'
  | 'rejected'
  | 'accepted'

export interface Job {
  id: string
  created_by: string
  title: string
  organization: string
  description: string
  location: string
  employment_type: EmploymentType
  workplace_type: WorkplaceType
  experience_level: ExperienceLevel
  salary_min: number | null
  salary_max: number | null
  salary_currency: string
  application_deadline: string | null
  status: JobStatus
  created_at: string
  updated_at: string
  requirements?: JobRequirement[]
  skills?: JobSkill[]
}

export interface JobRequirement {
  id: string
  job_id: string
  requirement: string
  created_at: string
}

export interface JobSkill {
  job_id: string
  skill_id: string
  created_at: string
  skill?: {
    id: string
    name: string
  }
}

export interface JobApplication {
  id: string
  job_id: string
  applicant_id: string
  resume_url: string | null
  cover_letter: string
  status: ApplicationStatus
  applied_at: string
  updated_at: string
}

export interface CreateJobInput {
  title: string
  organization: string
  description: string
  location?: string
  employment_type: EmploymentType
  workplace_type: WorkplaceType
  experience_level?: ExperienceLevel
  salary_min?: number | null
  salary_max?: number | null
  salary_currency?: string
  application_deadline?: string | null
  status?: JobStatus
  requirements?: string[]
  skill_ids?: string[]
}

export interface ApplyForJobInput {
  job_id: string
  resume_url?: string | null
  cover_letter?: string
}

// ==========================================
// ERROR HANDLING
// ==========================================

function handleError(error: unknown, fallback: string): never {
  if (error instanceof Error) {
    throw error
  }

  throw new Error(fallback)
}

// ==========================================
// JOB RETRIEVAL
// ==========================================

export async function getOpenJobs(): Promise<Job[]> {
  const { data, error } = await supabase
    .from('jobs')
    .select(`
      *,
      job_requirements (
        id,
        job_id,
        requirement,
        created_at
      ),
      job_skills (
        job_id,
        skill_id,
        created_at,
        skill:skills (
          id,
          name
        )
      )
    `)
    .eq('status', 'open')
    .order('created_at', { ascending: false })

  if (error) handleError(error, 'Unable to fetch jobs.')

  return (data ?? []) as unknown as Job[]
}

export async function getJobById(jobId: string): Promise<Job> {
  const { data, error } = await supabase
    .from('jobs')
    .select(`
      *,
      job_requirements (
        id,
        job_id,
        requirement,
        created_at
      ),
      job_skills (
        job_id,
        skill_id,
        created_at,
        skill:skills (
          id,
          name
        )
      )
    `)
    .eq('id', jobId)
    .single()

  if (error) handleError(error, 'Unable to fetch job details.')
  if (!data) throw new Error('Job not found.')

  return data as unknown as Job
}

export async function getMyJobs(): Promise<Job[]> {
  const { data, error } = await supabase
    .from('jobs')
    .select(`
      *,
      job_requirements (
        id,
        job_id,
        requirement,
        created_at
      ),
      job_skills (
        job_id,
        skill_id,
        created_at,
        skill:skills (
          id,
          name
        )
      )
    `)
    .order('created_at', { ascending: false })

  if (error) handleError(error, 'Unable to fetch your jobs.')

  return (data ?? []) as unknown as Job[]
}

// ==========================================
// JOB CREATION
// ==========================================

export async function createJob(
  input: CreateJobInput
): Promise<Job> {
  const {
    requirements = [],
    skill_ids = [],
    ...jobData
  } = input

  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser()

  if (authError) handleError(authError, 'Unable to verify your account.')
  if (!user) throw new Error('You must be logged in to create a job.')

  const { data: job, error: jobError } = await supabase
    .from('jobs')
    .insert({
      ...jobData,
      created_by: user.id
    })
    .select()
    .single()

  if (jobError) handleError(jobError, 'Unable to create job.')

  try {
    if (requirements.length > 0) {
      const { error } = await supabase
        .from('job_requirements')
        .insert(
          requirements
            .map((requirement) => requirement.trim())
            .filter(Boolean)
            .map((requirement) => ({
              job_id: job.id,
              requirement
            }))
        )

      if (error) throw error
    }

    if (skill_ids.length > 0) {
      const uniqueSkillIds = [...new Set(skill_ids)]

      const { error } = await supabase
        .from('job_skills')
        .insert(
          uniqueSkillIds.map((skill_id) => ({
            job_id: job.id,
            skill_id
          }))
        )

      if (error) throw error
    }
  } catch (error) {
    // Roll back the job if its related records could not be created.
    await supabase.from('jobs').delete().eq('id', job.id)

    handleError(error, 'Unable to save job requirements or skills.')
  }

  return {
    ...job,
    requirements: [],
    skills: []
  } as Job
}

// ==========================================
// JOB UPDATES
// ==========================================

export async function updateJob(
  jobId: string,
  updates: Partial<CreateJobInput>
): Promise<Job> {
  const {
    requirements,
    skill_ids,
    ...jobUpdates
  } = updates

  const { data, error } = await supabase
    .from('jobs')
    .update({
      ...jobUpdates,
      updated_at: new Date().toISOString()
    })
    .eq('id', jobId)
    .select()
    .single()

  if (error) handleError(error, 'Unable to update job.')

  if (requirements !== undefined) {
    const { error: deleteError } = await supabase
      .from('job_requirements')
      .delete()
      .eq('job_id', jobId)

    if (deleteError) {
      handleError(deleteError, 'Unable to update job requirements.')
    }

    const cleanedRequirements = requirements
      .map((requirement) => requirement.trim())
      .filter(Boolean)

    if (cleanedRequirements.length > 0) {
      const { error: insertError } = await supabase
        .from('job_requirements')
        .insert(
          cleanedRequirements.map((requirement) => ({
            job_id: jobId,
            requirement
          }))
        )

      if (insertError) {
        handleError(insertError, 'Unable to save updated requirements.')
      }
    }
  }

  if (skill_ids !== undefined) {
    const { error: deleteError } = await supabase
      .from('job_skills')
      .delete()
      .eq('job_id', jobId)

    if (deleteError) {
      handleError(deleteError, 'Unable to update job skills.')
    }

    const uniqueSkillIds = [...new Set(skill_ids)]

    if (uniqueSkillIds.length > 0) {
      const { error: insertError } = await supabase
        .from('job_skills')
        .insert(
          uniqueSkillIds.map((skill_id) => ({
            job_id: jobId,
            skill_id
          }))
        )

      if (insertError) {
        handleError(insertError, 'Unable to save updated job skills.')
      }
    }
  }

  return data as Job
}

export async function updateJobStatus(
  jobId: string,
  status: JobStatus
): Promise<Job> {
  const { data, error } = await supabase
    .from('jobs')
    .update({
      status,
      updated_at: new Date().toISOString()
    })
    .eq('id', jobId)
    .select()
    .single()

  if (error) handleError(error, 'Unable to update job status.')

  return data as Job
}

export async function deleteJob(jobId: string): Promise<void> {
  const { error } = await supabase
    .from('jobs')
    .delete()
    .eq('id', jobId)

  if (error) handleError(error, 'Unable to delete job.')
}

// ==========================================
// JOB APPLICATIONS
// ==========================================

export async function applyForJob(
  input: ApplyForJobInput
): Promise<JobApplication> {
  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser()

  if (authError) handleError(authError, 'Unable to verify your account.')
  if (!user) throw new Error('You must be logged in to apply.')

  const { data, error } = await supabase
    .from('job_applications')
    .insert({
      job_id: input.job_id,
      applicant_id: user.id,
      resume_url: input.resume_url ?? null,
      cover_letter: input.cover_letter ?? '',
      status: 'pending'
    })
    .select()
    .single()

  if (error) handleError(error, 'Unable to submit your application.')

  return data as JobApplication
}

export async function getMyApplications(): Promise<JobApplication[]> {
  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser()

  if (authError) handleError(authError, 'Unable to verify your account.')
  if (!user) throw new Error('You must be logged in.')

  const { data, error } = await supabase
    .from('job_applications')
    .select(`
      *,
      job:jobs (
        id,
        title,
        organization,
        location,
        employment_type,
        workplace_type,
        status
      )
    `)
    .eq('applicant_id', user.id)
    .order('applied_at', { ascending: false })

  if (error) handleError(error, 'Unable to fetch your applications.')

  return (data ?? []) as unknown as JobApplication[]
}

export async function getApplicationsForJob(
  jobId: string
): Promise<JobApplication[]> {
  const { data, error } = await supabase
    .from('job_applications')
    .select(`
      *,
      applicant:profiles (
        id,
        full_name,
        avatar_url
      )
    `)
    .eq('job_id', jobId)
    .order('applied_at', { ascending: false })

  if (error) handleError(error, 'Unable to fetch job applications.')

  return (data ?? []) as unknown as JobApplication[]
}

export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus
): Promise<JobApplication> {
  const { data, error } = await supabase
    .from('job_applications')
    .update({
      status,
      updated_at: new Date().toISOString()
    })
    .eq('id', applicationId)
    .select()
    .single()

  if (error) handleError(error, 'Unable to update application status.')

  return data as JobApplication
}

export async function withdrawApplication(
  applicationId: string
): Promise<void> {
  const { error } = await supabase
    .from('job_applications')
    .delete()
    .eq('id', applicationId)

  if (error) handleError(error, 'Unable to withdraw application.')
}

// ==========================================
// SKILLS
// ==========================================

export async function getAvailableSkills(): Promise<
  { id: string; name: string }[]
> {
  const { data, error } = await supabase
    .from('skills')
    .select('id, name')
    .order('name', { ascending: true })

  if (error) handleError(error, 'Unable to fetch skills.')

  return data ?? []
}
