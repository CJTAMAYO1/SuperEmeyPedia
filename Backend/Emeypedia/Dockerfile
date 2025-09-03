# Dockerfile para Django API con Python 3.13
FROM python:3.13.3-slim

# Evitar buffer de salida
ENV PYTHONUNBUFFERED 1

# Crear directorio de trabajo
WORKDIR /app

# Instalar dependencias del sistema necesarias
RUN apt-get update && apt-get install -y \
    build-essential \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copiar requirements y actualizar pip
COPY requirements.txt .
RUN pip install --upgrade pip
RUN pip install --no-cache-dir -r requirements.txt

# Copiar todo el proyecto
COPY . .

# Exponer puerto de Django
EXPOSE 8000

# Variables de entorno por defecto (puedes sobreescribirlas en docker-compose)
ENV DEBUG=1
ENV POSTGRES_DB=emeypedia
ENV POSTGRES_USER=emeyuser
ENV POSTGRES_PASSWORD=emeyce
ENV POSTGRES_HOST=db

# Comando para correr Django
CMD ["./wait-for-it.sh", "db:5432", "--", "python", "manage.py", "runserver", "0.0.0.0:8000"]

