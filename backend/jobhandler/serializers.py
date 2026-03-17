from rest_framework import serializers
from .models import Job


class JobSerializer(serializers.ModelSerializer):

    class Meta:
        model = Job

        fields = [
            "id",
            "company",
            "title",
            "status",
            "applied_date"
        ]

        read_only_fields = ["id", "applied_date"]
    