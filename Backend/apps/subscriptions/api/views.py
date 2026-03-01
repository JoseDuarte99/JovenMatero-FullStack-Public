from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from django.conf import settings

from ..models import Subscription
from .serializers import SubscriptionSerializer

# Importamos Resend
from apps.common.email import send_subscription_confirmation


class SubscriptionView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = SubscriptionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data["email"]

        sub, created = Subscription.objects.get_or_create(email=email)

        if not sub.is_active:
            sub.generate_new_token()

        if sub.is_active:
            return Response(
                {"message": "Este correo ya está suscripto."},
                status=status.HTTP_200_OK
            )

        confirm_url = f"{settings.FRONTEND_URL}/confirm_subscription?token={sub.token}"

        # Enviar email con Resend
        try:
            send_subscription_confirmation(email, confirm_url)
        except Exception as e:
            print("Error Resend:", e)
            return Response(
                {"message": "No pudimos enviar el correo. Intenta más tarde."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

        return Response(
            {"message": "Te enviamos un correo para confirmar tu suscripción."},
            status=status.HTTP_200_OK
        )





class ConfirmSubscriptionView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        token = request.query_params.get("token")
        
        if not token:
            return Response({"message": "Token requerido."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            sub = Subscription.objects.get(token=token)
        except Subscription.DoesNotExist:
            return Response({"message": "Token inválido."}, status=status.HTTP_404_NOT_FOUND)

        if sub.token_expires_at < timezone.now(): 
            return Response({"message": "El token expiró. Volvé a suscribirte."}, status=status.HTTP_400_BAD_REQUEST)

        sub.is_active = True
        sub.save()

        return Response({"message": "Suscripción confirmada."}, status=status.HTTP_200_OK)

# ----------------------------------------------------------------------------------------

class UnsubscribeView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        token = request.query_params.get("token")
        if not token:
            return Response({"message": "Token requerido."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            sub = Subscription.objects.get(token=token)
        except Subscription.DoesNotExist:
            return Response({"message": "Token inválido."}, status=status.HTTP_404_NOT_FOUND)

        sub.is_active = False
        sub.save()

        return Response({"message": "Te desuscribiste correctamente."}, status=status.HTTP_200_OK)



# --------------------------------------------- DEVELOPMENT ---------------------------------------------
# from django.utils import timezone
# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from rest_framework.permissions import AllowAny
# from django.core.mail import send_mail
# from django.core.mail import EmailMultiAlternatives
# from django.conf import settings



# from ..models import Subscription
# from .serializers import SubscriptionSerializer


# class SubscriptionView(APIView):
#     permission_classes = [AllowAny]

#     def post(self, request):
#         serializer = SubscriptionSerializer(data=request.data)
#         serializer.is_valid(raise_exception=True)

#         email = serializer.validated_data["email"]

#         sub, created = Subscription.objects.get_or_create(email=email)

#         if not sub.is_active: 
#             sub.generate_new_token()

#         if sub.is_active:
#             return Response(
#                 {"message": "Este correo ya está suscripto."},
#                 status=status.HTTP_200_OK
#             )

#         confirm_url = f"{settings.FRONTEND_URL}/confirm_subscription?token={sub.token}"

#         try:
#             subject = "Confirmá tu suscripción"
#             from_email = settings.DEFAULT_FROM_EMAIL
#             to = [email]

#             # Plain text (fallback)
#             text_content = f"Bienvenido! Hacé clic en este enlace para confirmar tu suscripción: {confirm_url}\n\nPor favor, no respondas a este correo."

#             # HTML with style
#             html_content = f"""
#             <html>
#                 <body style="font-family: Arial, sans-serif; color: #333;">
#                 <h2 style="color: #2c3e50;">¡Bienvenido!</h2>
#                 <p>Gracias por confiar en nosotros. Para confirmar tu suscripción, hacé clic en el siguiente enlace:</p>
#                 <p><a href="{confirm_url}" style="background-color:#27ae60; color:white; padding:10px 15px; text-decoration:none; border-radius:5px;">Confirmar suscripción</a></p>
#                 <hr>
#                 <p style="font-size:12px; color:#888;">Este es un correo automático, por favor no respondas a este mensaje.</p>
#                 </body>
#             </html>
#             """

#             msg = EmailMultiAlternatives(subject, text_content, from_email, to)
#             msg.attach_alternative(html_content, "text/html")
#             msg.send()
            
#         except Exception as e: 
#             return Response( 
#                 {"message": "No pudimos enviar el correo. Intenta más tarde."}, 
#                 status=status.HTTP_500_INTERNAL_SERVER_ERROR 
#             )

#         return Response(
#             {"message": "Te enviamos un correo para confirmar tu suscripción."},
#             status=status.HTTP_200_OK
#         )
# # ----------------------------------------------------------------------------------------
