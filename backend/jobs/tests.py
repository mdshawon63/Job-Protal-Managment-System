from datetime import date, timedelta

from django.core.management import call_command
from django.urls import reverse
from django.test import TestCase
from rest_framework.test import APITestCase

from accounts.models import User
from companies.models import Company
from jobs.models import Job


class SeedDemoJobsTests(TestCase):
    def test_seed_command_is_idempotent(self):
        call_command("seed_demo_jobs", verbosity=0)
        call_command("seed_demo_jobs", verbosity=0)

        demo_jobs = Job.objects.filter(title__startswith="Demo ")
        self.assertEqual(demo_jobs.count(), 14)
        self.assertEqual(
            demo_jobs.filter(status=Job.Status.PUBLISHED).count(),
            14,
        )


class PublicJobListingTests(APITestCase):
    def setUp(self):
        recruiter = User.objects.create_user(
            username="recruiter",
            password="test-password-123",
            role=User.Role.RECRUITER,
        )
        self.recruiter = recruiter
        company = Company.objects.create(
            owner=recruiter,
            name="Northstar",
            description="A growing team",
            email="hello@northstar.example",
            location="Dhaka",
            industry="Technology",
        )
        self.published_job = Job.objects.create(
            company=company,
            posted_by=recruiter,
            title="Product Designer",
            description="Design useful products.",
            requirements="Product design experience",
            responsibilities="Build great experiences",
            location="Dhaka",
            skills="Figma",
            application_deadline=date.today() + timedelta(days=30),
            status=Job.Status.PUBLISHED,
        )
        Job.objects.create(
            company=company,
            posted_by=recruiter,
            title="Private draft",
            description="Not yet published.",
            requirements="",
            responsibilities="",
            location="Dhaka",
            skills="",
            application_deadline=date.today() + timedelta(days=30),
            status=Job.Status.DRAFT,
        )

    def test_anonymous_users_can_list_only_published_jobs(self):
        response = self.client.get(reverse("job-list-create"))

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(response.data["results"][0]["id"], self.published_job.id)

    def test_anonymous_browsable_job_listing_does_not_error(self):
        response = self.client.get(
            reverse("job-list-create"),
            HTTP_ACCEPT="text/html",
        )

        self.assertEqual(response.status_code, 200)

    def test_anonymous_users_can_view_published_job_details(self):
        response = self.client.get(
            reverse("job-detail", kwargs={"pk": self.published_job.pk})
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["title"], "Product Designer")

    def test_anonymous_browsable_job_details_do_not_error(self):
        response = self.client.get(
            reverse("job-detail", kwargs={"pk": self.published_job.pk}),
            HTTP_ACCEPT="text/html",
        )

        self.assertEqual(response.status_code, 200)

    def test_recruiter_can_view_their_own_job_details(self):
        self.client.force_authenticate(user=self.recruiter)

        response = self.client.get(
            reverse("job-detail", kwargs={"pk": self.published_job.pk})
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["title"], "Product Designer")
