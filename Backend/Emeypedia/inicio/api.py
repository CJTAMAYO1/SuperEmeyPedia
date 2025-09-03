from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.urls import reverse

@api_view(["GET"])
def api_root(request, format=None):
    return Response({
        "articulos": request.build_absolute_uri("/api/articulos/"),
        "comentarios": request.build_absolute_uri("/api/comentarios/"),
        "usuarios": request.build_absolute_uri("/api/usuarios/"),
        "login": request.build_absolute_uri("/api/usuarios/login/"),
        "profile": request.build_absolute_uri("/api/usuarios/profile/"),
    })
