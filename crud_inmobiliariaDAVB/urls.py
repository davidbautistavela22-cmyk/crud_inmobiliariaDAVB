# crud_inmobiliariaDAVB/urls.py
from django.contrib import admin
from django.urls import path, include
from inmobiliaria import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.index, name='index'),
    path('propiedades/', include('inmobiliaria.urls')),
]