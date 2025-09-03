from django.core.files.storage import Storage
from firebase_config import bucket

class FirebaseStorage(Storage):
    def _open(self, name, mode='rb'):
        raise NotImplementedError("Leer archivos directamente desde Firebase no está soportado")

    def _save(self, name, content):
        blob = bucket.blob(name)
        blob.upload_from_file(content.file, content_type=content.content_type)
        blob.make_public()
        return name

    def url(self, name):
        blob = bucket.blob(name)
        return blob.public_url

    # Django requiere estos métodos
    def exists(self, name):
        # Siempre retorna False para forzar subida de nuevo
        # Si quieres, puedes verificar en Firebase si existe
        blob = bucket.blob(name)
        return blob.exists()

    def delete(self, name):
        blob = bucket.blob(name)
        blob.delete()
