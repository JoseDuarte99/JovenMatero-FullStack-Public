from rest_framework import serializers
from ..models import Subscription

class SubscriptionSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(required=True)

    class Meta:
        model = Subscription
        fields = ['email']
