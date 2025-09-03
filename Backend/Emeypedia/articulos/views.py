from rest_framework import viewsets, permissions, filters
from .models import Articulo
from .serializers import ArticuloSerializer

class ArticuloViewSet(viewsets.ModelViewSet):
    queryset = Articulo.objects.all()
    serializer_class = ArticuloSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [filters.SearchFilter]
    search_fields = [
        'titulo', 'subcategoria', 'subcategoria2', 'subcategoria3', 
        'subcategoria4', 'subcategoria5', 'subcategoria6', 'subcategoria7',
        'subcategoria8', 'subcategoria9', 'subcategoria10', 
        'contenido_texto', 'contenido_texto2', 'contenido_texto4',
        'contenido_texto6', 'contenido_texto7', 'contenido_texto8',
        'contenido_texto9', 'contenido_texto10', 'autor__username'
    ]

    def perform_create(self, serializer):
        serializer.save(autor=self.request.user)
