from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    foto = models.ImageField(upload_to="perfiles/", blank=True, null=True)
    bio = models.TextField(blank=True, null=True)
    rol = models.CharField(max_length=50, default="cliente")  # ejemplo: admin, cliente, editor

    def __str__(self):
        return self.user.username
