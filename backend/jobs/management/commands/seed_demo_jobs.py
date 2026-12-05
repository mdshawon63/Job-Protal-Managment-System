from datetime import date, timedelta

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from accounts.models import User
from companies.models import Company
from jobs.models import Job


DEMO_COMPANIES = [
    {
        "name": "JobSphere Demo Studio",
        "description": "Demo company for local development listings.",
        "email": "studio@jobsphere-demo.example",
        "location": "Dhaka",
        "industry": "Technology",
    },
    {
        "name": "JobSphere Demo Analytics",
        "description": "Demo company for local development listings.",
        "email": "analytics@jobsphere-demo.example",
        "location": "Chattogram",
        "industry": "Data and Analytics",
    },
    {
        "name": "JobSphere Demo Commerce",
        "description": "Demo company for local development listings.",
        "email": "commerce@jobsphere-demo.example",
        "location": "Dhaka",
        "industry": "E-commerce",
    },
]

DEMO_JOBS = [
    {
        "company": "JobSphere Demo Studio",
        "title": "Demo React Developer",
        "description": "Demo listing for local development. Build and improve accessible React interfaces.",
        "requirements": "JavaScript, React, and an understanding of responsive web design.",
        "responsibilities": "Build reusable UI components and collaborate with the product team.",
        "location": "Dhaka",
        "job_type": Job.JobType.FULL_TIME,
        "experience_level": Job.ExperienceLevel.ENTRY,
        "salary_min": 35000,
        "salary_max": 55000,
        "skills": "React, JavaScript, CSS, Git",
        "is_featured": True,
    },
    {
        "company": "JobSphere Demo Studio",
        "title": "Demo Product Designer",
        "description": "Demo listing for local development. Help shape clear and useful digital products.",
        "requirements": "Experience with product design workflows and prototyping tools.",
        "responsibilities": "Create user flows, prototypes, and polished product interfaces.",
        "location": "Remote",
        "job_type": Job.JobType.REMOTE,
        "experience_level": Job.ExperienceLevel.MID,
        "salary_min": 50000,
        "salary_max": 75000,
        "skills": "Product design, Figma, prototyping, user research",
        "is_featured": True,
    },
    {
        "company": "JobSphere Demo Analytics",
        "title": "Demo Data Analyst",
        "description": "Demo listing for local development. Turn sample business data into useful insights.",
        "requirements": "SQL, spreadsheet skills, and clear written communication.",
        "responsibilities": "Prepare reports, validate data, and share findings with stakeholders.",
        "location": "Chattogram",
        "job_type": Job.JobType.FULL_TIME,
        "experience_level": Job.ExperienceLevel.ENTRY,
        "salary_min": 30000,
        "salary_max": 48000,
        "skills": "SQL, Python, spreadsheets, data visualization",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Commerce",
        "title": "Demo Digital Marketing Associate",
        "description": "Demo listing for local development. Support campaigns for a sample online store.",
        "requirements": "Interest in digital marketing, analytics, and content planning.",
        "responsibilities": "Assist with campaign setup, reporting, and content calendars.",
        "location": "Dhaka",
        "job_type": Job.JobType.FULL_TIME,
        "experience_level": Job.ExperienceLevel.ENTRY,
        "salary_min": 28000,
        "salary_max": 42000,
        "skills": "Digital marketing, content, analytics, communication",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Studio",
        "title": "Demo Python Backend Developer",
        "description": "Demo listing for local development. Build dependable APIs for a sample product.",
        "requirements": "Python, Django, PostgreSQL, and REST API experience.",
        "responsibilities": "Develop API endpoints, improve data access, and write maintainable backend code.",
        "location": "Dhaka",
        "job_type": Job.JobType.FULL_TIME,
        "experience_level": Job.ExperienceLevel.MID,
        "salary_min": 60000,
        "salary_max": 90000,
        "skills": "Python, Django, PostgreSQL, REST APIs",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Studio",
        "title": "Demo QA Automation Engineer",
        "description": "Demo listing for local development. Help keep a sample web platform reliable.",
        "requirements": "Testing fundamentals and experience with browser automation.",
        "responsibilities": "Create test plans, automate regression checks, and report defects.",
        "location": "Remote",
        "job_type": Job.JobType.REMOTE,
        "experience_level": Job.ExperienceLevel.MID,
        "salary_min": 50000,
        "salary_max": 76000,
        "skills": "QA, Playwright, test automation, API testing",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Studio",
        "title": "Demo UX Researcher",
        "description": "Demo listing for local development. Help a sample product team understand its users.",
        "requirements": "Research planning, interview skills, and synthesis of qualitative feedback.",
        "responsibilities": "Conduct interviews, summarize findings, and partner with designers.",
        "location": "Dhaka",
        "job_type": Job.JobType.FULL_TIME,
        "experience_level": Job.ExperienceLevel.MID,
        "salary_min": 45000,
        "salary_max": 70000,
        "skills": "UX research, user interviews, usability testing",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Studio",
        "title": "Demo Frontend Development Intern",
        "description": "Demo listing for local development. Learn frontend development on a sample product team.",
        "requirements": "Basic HTML, CSS, JavaScript, and eagerness to learn React.",
        "responsibilities": "Help implement UI components and verify responsive layouts.",
        "location": "Dhaka",
        "job_type": Job.JobType.INTERNSHIP,
        "experience_level": Job.ExperienceLevel.ENTRY,
        "salary_min": 15000,
        "salary_max": 22000,
        "skills": "HTML, CSS, JavaScript, React",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Analytics",
        "title": "Demo Business Intelligence Analyst",
        "description": "Demo listing for local development. Create useful dashboards from sample business data.",
        "requirements": "SQL, dashboarding, and clear communication of analytical results.",
        "responsibilities": "Build reports, validate metrics, and answer stakeholder questions.",
        "location": "Chattogram",
        "job_type": Job.JobType.FULL_TIME,
        "experience_level": Job.ExperienceLevel.MID,
        "salary_min": 45000,
        "salary_max": 68000,
        "skills": "SQL, Power BI, data modeling, analytics",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Analytics",
        "title": "Demo Junior Data Engineer",
        "description": "Demo listing for local development. Support data pipelines for a sample analytics team.",
        "requirements": "Python fundamentals, SQL, and basic knowledge of ETL workflows.",
        "responsibilities": "Maintain data jobs, validate inputs, and document pipeline behavior.",
        "location": "Remote",
        "job_type": Job.JobType.REMOTE,
        "experience_level": Job.ExperienceLevel.ENTRY,
        "salary_min": 40000,
        "salary_max": 62000,
        "skills": "Python, SQL, ETL, data quality",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Commerce",
        "title": "Demo Operations Coordinator",
        "description": "Demo listing for local development. Help coordinate day-to-day sample store operations.",
        "requirements": "Organization, attention to detail, and spreadsheet skills.",
        "responsibilities": "Track tasks, coordinate schedules, and keep operational records current.",
        "location": "Dhaka",
        "job_type": Job.JobType.FULL_TIME,
        "experience_level": Job.ExperienceLevel.ENTRY,
        "salary_min": 28000,
        "salary_max": 42000,
        "skills": "Operations, coordination, spreadsheets, communication",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Commerce",
        "title": "Demo Customer Support Specialist",
        "description": "Demo listing for local development. Help customers with a sample online storefront.",
        "requirements": "Clear written communication and a customer-focused approach.",
        "responsibilities": "Respond to questions, document issues, and route complex cases.",
        "location": "Remote",
        "job_type": Job.JobType.REMOTE,
        "experience_level": Job.ExperienceLevel.ENTRY,
        "salary_min": 24000,
        "salary_max": 36000,
        "skills": "Customer support, communication, problem solving",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Studio",
        "title": "Demo Mobile App Developer",
        "description": "Demo listing for local development. Build mobile experiences for a sample service.",
        "requirements": "Mobile development fundamentals and experience with a cross-platform framework.",
        "responsibilities": "Implement mobile screens, connect APIs, and fix reported issues.",
        "location": "Dhaka",
        "job_type": Job.JobType.CONTRACT,
        "experience_level": Job.ExperienceLevel.MID,
        "salary_min": 55000,
        "salary_max": 82000,
        "skills": "React Native, JavaScript, REST APIs, mobile UI",
        "is_featured": False,
    },
    {
        "company": "JobSphere Demo Commerce",
        "title": "Demo Content Writer",
        "description": "Demo listing for local development. Write clear content for a sample online brand.",
        "requirements": "Strong writing, editing, and research skills.",
        "responsibilities": "Draft product copy, review articles, and maintain a content calendar.",
        "location": "Chattogram",
        "job_type": Job.JobType.PART_TIME,
        "experience_level": Job.ExperienceLevel.ENTRY,
        "salary_min": 18000,
        "salary_max": 28000,
        "skills": "Writing, editing, research, content planning",
        "is_featured": False,
    },
]


class Command(BaseCommand):
    help = "Create clearly labeled sample companies and published jobs for local development."

    @transaction.atomic
    def handle(self, *args, **options):
        recruiter, created = User.objects.get_or_create(
            username="jobsphere_demo_recruiter",
            defaults={
                "email": "recruiter@jobsphere-demo.example",
                "first_name": "JobSphere",
                "last_name": "Demo Recruiter",
                "role": User.Role.RECRUITER,
                "is_active": False,
            },
        )
        if created:
            recruiter.set_unusable_password()
            recruiter.save(update_fields=["password"])
        elif recruiter.role != User.Role.RECRUITER:
            raise CommandError(
                "The jobsphere_demo_recruiter account already exists with a different role."
            )
        elif recruiter.is_active:
            raise CommandError(
                "The jobsphere_demo_recruiter account already exists and is active."
            )

        companies = {}
        for company_data in DEMO_COMPANIES:
            company, _ = Company.objects.get_or_create(
                name=company_data["name"],
                defaults={
                    **company_data,
                    "owner": recruiter,
                },
            )
            if company.owner_id != recruiter.id:
                raise CommandError(
                    f"{company.name} already exists and is owned by another user."
                )
            companies[company.name] = company

        created_count = 0
        deadline = date.today() + timedelta(days=60)
        for job_data in DEMO_JOBS:
            data = {
                **job_data,
                "company": companies[job_data["company"]],
                "posted_by": recruiter,
                "application_deadline": deadline,
                "status": Job.Status.PUBLISHED,
            }
            job, created = Job.objects.get_or_create(
                company=data["company"],
                title=data["title"],
                defaults=data,
            )
            if job.posted_by_id != recruiter.id:
                raise CommandError(
                    f"{job.title} already exists and is owned by another user."
                )
            created_count += int(created)

        self.stdout.write(
            self.style.SUCCESS(
                f"Demo data ready: {created_count} new jobs; "
                f"{len(DEMO_JOBS)} demo jobs available."
            )
        )
