from django.urls import path
from django.contrib.auth import views as auth_views
from inmobiliaria import views

urlpatterns = [
    path('', views.propiedad_list, name='propiedad_list'),
    path('new/', views.crear_propiedad, name='crear_propiedad'),
    path('delete/<int:pk>/', views.eliminar_propiedad, name='eliminar_propiedad'),
    path('editar/<int:pk>/', views.editar_propiedad, name='editar_propiedad'),
    path('generar_pdf/', views.generar_pdf_propiedades, name='generar_pdf_propiedades'),
    path('login/', auth_views.LoginView.as_view(redirect_authenticated_user=True), name='login'),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
    path('register/', views.register, name='register'),
]
