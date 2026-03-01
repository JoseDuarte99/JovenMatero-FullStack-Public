from .base import * 
import os
import dj_database_url
from dotenv import load_dotenv


load_dotenv()

# SECURITY WARNING: keep the secret key used in production secret!
SECRET_KEY = os.getenv("X_X_X_X")

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = os.getenv("X_X_X_X", "False") == "True"

ALLOWED_HOSTS = os.getenv("X_X_X_X", "").split(",")


# Database
# https://docs.djangoproject.com/en/5.2/ref/settings/#databases

# DATABASES = {
#     'default': {
#         'ENGINE': 'django.db.backends.postgresql',
#         'NAME': os.getenv('X_X_X_X'),
#         'USER': os.getenv('X_X_X_X'),
#         'PASSWORD': os.getenv('X_X_X_X'),
#         'HOST': os.getenv('X_X_X_X'),
#         'PORT': os.getenv('X_X_X_X'),
#     }
# }

DATABASES = {
    'default': dj_database_url.config(default=os.getenv("X_X_X_X"))
}



# Static files (CSS, JavaScript, Images)
# https://docs.djangoproject.com/en/5.2/howto/static-files/
  


EMAIL_BACKEND = os.getenv("X_X_X_X")
EMAIL_HOST = os.getenv("X_X_X_X")
EMAIL_PORT = int(os.environ.get("X_X_X_X"))
EMAIL_USE_TLS = os.environ.get("X_X_X_X") == "True" 
EMAIL_USE_SSL = os.environ.get("X_X_X_X") == "True"

EMAIL_HOST_USER = os.getenv("X_X_X_X")
EMAIL_HOST_PASSWORD = os.getenv("X_X_X_X")

DEFAULT_FROM_EMAIL = os.getenv("X_X_X_X", EMAIL_HOST_USER)


FRONTEND_URL = os.getenv("X_X_X_X")



# CORS Authorization
CORS_ALLOWED_ORIGINS = os.getenv("X_X_X_X", "").split(",") 
CSRF_TRUSTED_ORIGINS = os.getenv("X_X_X_X", "").split(",")
