from django.db import models
from django.contrib.auth.models import User


class Job(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="jobs"
    )

    company = models.CharField(max_length=255)

    title = models.CharField(max_length=255)

    STATUS_CHOICES = [
        ("Applied", "Applied"),
        ("Interview", "Interview"),
        ("Rejected", "Rejected"),
        ("Offer", "Offer"),
    ]

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Applied"
    )

    applied_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.company} - {self.title}"