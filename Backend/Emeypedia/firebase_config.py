import firebase_admin
from firebase_admin import credentials, storage

cred = credentials.Certificate("firebase/emeypedia-1cabb-firebase-adminsdk-fbsvc-3e35ee3706.json")

firebase_admin.initialize_app(cred, {
    'storageBucket': 'emeypedia-1cabb.firebasestorage.app'
})

# Bucket global
bucket = storage.bucket()

