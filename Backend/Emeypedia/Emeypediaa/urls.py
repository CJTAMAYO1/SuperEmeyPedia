from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from inicio.api import api_root

urlpatterns = [
    # Panel de administración
    path("admin/", admin.site.urls),

    # APIs principales
    path("api/", api_root, name="api-root"),
    path("api/articulos/", include("articulos.urls")),
    path("api/comentarios/", include("comentarios.urls")),
    path("api/usuarios/", include("usuarios.urls")),

] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
