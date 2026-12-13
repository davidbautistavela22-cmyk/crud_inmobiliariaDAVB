from django.contrib import admin
from .models import Propiedad


@admin.register(Propiedad)
class PropiedadAdmin(admin.ModelAdmin):
    list_display = ('id', 'nombre', 'tipo', 'fecha_creacion')
    search_fields = ('nombre', 'tipo')
