from django.contrib.auth.models import User
from django.contrib.auth import authenticate

from rest_framework import viewsets, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny

from rest_framework_simplejwt.tokens import RefreshToken

from .models import Job
from .serializers import JobSerializer

from rest_framework.viewsets import ModelViewSet

from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Profile
from .serializers import ProfileSerializer



# -----------------------------
# SIGNUP
# -----------------------------

@api_view(["POST"])
@permission_classes([AllowAny])
def signup(request):

    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response(
            {"error": "Username and password required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(username=username).exists():
        return Response(
            {"error": "User already exists"},
            status=status.HTTP_400_BAD_REQUEST
        )

    User.objects.create_user(
        username=username,
        password=password
    )

    return Response(
        {"message": "User created successfully"},
        status=status.HTTP_201_CREATED
    )


# -----------------------------
# LOGIN
# -----------------------------

@api_view(["POST"])
@permission_classes([AllowAny])
def login(request):

    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(
        username=username,
        password=password
    )

    if user is None:
        return Response(
            {"error": "Invalid credentials"},
            status=status.HTTP_401_UNAUTHORIZED
        )

    refresh = RefreshToken.for_user(user)

    return Response({
        "access": str(refresh.access_token),
        "refresh": str(refresh)
    })


# -----------------------------
# JOB CRUD
# -----------------------------

class JobViewSet(ModelViewSet):

    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Job.objects.filter(
            user=self.request.user
        ).order_by("-applied_date")

    def perform_create(self, serializer):

        serializer.save(user=self.request.user)
        
        



class ProfileView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        profile = request.user.profile
        serializer = ProfileSerializer(profile)

        return Response(serializer.data)

    def put(self, request):

        profile = request.user.profile
        serializer = ProfileSerializer(profile, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)        
        
        
