from django.urls import path
from .views import SubscriptionView, ConfirmSubscriptionView, UnsubscribeView

urlpatterns = [
    path("subscribe/", SubscriptionView.as_view()),
    path("confirm-subscription/", ConfirmSubscriptionView.as_view()),
    path("unsubscribe/", UnsubscribeView.as_view()),
]
