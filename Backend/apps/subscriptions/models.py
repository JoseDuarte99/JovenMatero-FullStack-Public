import uuid
from django.db import models
from django.utils import timezone
from datetime import timedelta

class Subscription(models.Model):
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=False)
    token = models.UUIDField(default=uuid.uuid4, unique=True)
    token_expires_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def generate_new_token(self):
        self.token = uuid.uuid4()
        self.token_expires_at = timezone.now() + timedelta(hours=24)  
        self.save()

    def __str__(self):
        return self.email
