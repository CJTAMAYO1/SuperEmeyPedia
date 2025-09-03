from rest_framework import serializers
from .models import Comentario

class ComentarioSerializer(serializers.ModelSerializer):
    usuario = serializers.StringRelatedField(read_only=True)  # muestra username
    articulo = serializers.PrimaryKeyRelatedField(read_only=True)  # solo id del artículo

    class Meta:
        model = Comentario
        fields = '__all__'
        read_only_fields = ['usuario', 'articulo', 'fecha_creacion']
