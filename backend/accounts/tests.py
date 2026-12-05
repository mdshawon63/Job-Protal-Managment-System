from rest_framework.test import APITestCase

from .models import User


class PublicRegistrationTests(APITestCase):
    def test_registration_cannot_create_an_admin_account(self):
        response = self.client.post(
            "/api/auth/register/",
            {
                "username": "unexpected-admin",
                "email": "admin@example.com",
                "password": "a-secure-password",
                "role": User.Role.ADMIN,
            },
        )

        self.assertEqual(response.status_code, 400)
        self.assertFalse(User.objects.filter(username="unexpected-admin").exists())
