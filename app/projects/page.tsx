import type { Metadata } from 'next'
import { ProjectsArchive } from '@/components/projects-archive'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'All Projects -Shivani Sinha',
  description:
    'Explore all UI/UX, Web Design, Wireframes, Branding, Logo, and Digital Design projects by Shivani Sinha.',
}

export default function ProjectsPage() {
  return (
    <>
      <ProjectsArchive />
      <SiteFooter />
    </>
  )
}
