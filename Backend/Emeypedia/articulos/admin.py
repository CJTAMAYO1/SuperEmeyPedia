from django.contrib import admin
from .models import Articulo

@admin.register(Articulo)
class ArticuloAdmin(admin.ModelAdmin):
    list_display = ("id", "titulo", "autor")  # solo los que EXISTEN en tu modelo
    search_fields = ("titulo", "contenido")