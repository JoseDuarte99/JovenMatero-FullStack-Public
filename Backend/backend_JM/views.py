from django.http import HttpResponse

def home(request):
    return HttpResponse("App funcionando correctamente")
