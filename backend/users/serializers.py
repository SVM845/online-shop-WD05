from django.contrib.auth.models import User
from rest_framework import serializers
from django.contrib.auth import authenticate
from django.utils.crypto import get_random_string



#serializer for registering account / signup
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    full_name = serializers.CharField(write_only=True)

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError(
                "This email is already registered."
            )
        return value

    class Meta:
        model = User
        fields = ['full_name', 'email', 'password']

    def create(self, validated_data):
        full_name = validated_data.pop('full_name')

        username = f"customer_{get_random_string(8)}"

        user = User.objects.create_user(
            username=username,
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=full_name
        )

        return user

#serializer for login
class LoginSerializer(serializers.Serializer):

    identifier = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        identifier = data.get('identifier')
        password = data.get('password')

        user = User.objects.filter(email=identifier).first()

        if not user:
            user = User.objects.filter(username=identifier).first()

        if user:
            authenticated_user = authenticate(
                username=user.username,
                password=password
            )
        else:
            authenticated_user = None

        if not authenticated_user:
            raise serializers.ValidationError(
                "Invalid username/email or password."
            )

        data['user'] = authenticated_user

        return data