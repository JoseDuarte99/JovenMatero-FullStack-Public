import os
import resend

resend.api_key = os.getenv("X_X_X_X")


def send_subscription_confirmation(to_email: str, confirm_url: str):
    html = f"""
        <html>
            <body style="font-family: Arial, sans-serif; color: #333;">
                <h2 style="color: #2c3e50;">¡Bienvenido!</h2>
                <p>Gracias por confiar en nosotros. Para confirmar tu suscripción, hacé clic en el siguiente enlace:</p>
                <p>
                    <a href="{confirm_url}" 
                       style="background-color:#27ae60; color:white; padding:10px 15px; 
                              text-decoration:none; border-radius:5px;">
                        Confirmar suscripción
                    </a>
                </p>
                <hr>
                <p style="font-size:12px; color:#888;">
                    Este es un correo automático, por favor no respondas a este mensaje.
                </p>
            </body>
        </html>
    """

    params = {
        "from": "x-x-x-x",
        "to": [to_email],
        "subject": "Confirmá tu suscripción",
        "html": html,
    }

    return resend.Emails.send(params)
