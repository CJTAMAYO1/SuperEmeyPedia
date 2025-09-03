from rest_framework import viewsets, permissions
from rest_framework.response import Response
from rest_framework.decorators import action
from django.shortcuts import get_object_or_404
from .models import Comentario
from articulos.models import Articulo
from .serializers import ComentarioSerializer

class ComentarioViewSet(viewsets.ModelViewSet):
    queryset = Comentario.objects.all().order_by('-fecha_creacion')
    serializer_class = ComentarioSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        # Se asigna automáticamente el usuario logueado
        # y el artículo al que pertenece el comentario
        articulo_id = self.request.data.get('articulo')
        articulo = get_object_or_404(Articulo, id=articulo_id)
        serializer.save(usuario=self.request.user, articulo=articulo)

    # endpoint extra: listar comentarios de un artículo
    @action(detail=False, methods=['get'], url_path='articulo/(?P<articulo_id>[^/.]+)')
    def comentarios_por_articulo(self, request, articulo_id=None):
        articulo = get_object_or_404(Articulo, id=articulo_id)
        comentarios = Comentario.objects.filter(articulo=articulo).order_by('-fecha_creacion')
        serializer = self.get_serializer(comentarios, many=True)
        return Response(serializer.data)
