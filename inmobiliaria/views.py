import os
import datetime
from django.conf import settings
from django.shortcuts import render, redirect, get_object_or_404
from django.http import HttpResponse
from django.contrib.auth.decorators import login_required
from django.db.models import Q
from .forms import PropiedadForm, RegistroForm
from .models import Propiedad


def index(request):
    return render(request, 'inmobiliaria/index.html')

def propiedad_list(request):
    query_davb = request.GET.get("q")
    if query_davb:
        propiedades_davb = Propiedad.objects.filter(
            Q(nombre__icontains=query_davb) | Q(tipo__icontains=query_davb)
        ).order_by('-fecha_creacion')
    else:
        propiedades_davb = Propiedad.objects.all().order_by('-fecha_creacion')
    return render(request, 'inmobiliaria/propiedad_list.html', {'propiedades': propiedades_davb})


@login_required
def crear_propiedad(request):
    if request.method == 'POST':
        form_davb = PropiedadForm(request.POST)
        if form_davb.is_valid():
            form_davb.save()
            return redirect('propiedad_list')
    else:
        form_davb = PropiedadForm()
    return render(request, 'inmobiliaria/propiedad_form.html', {'form': form_davb})


@login_required
def eliminar_propiedad(request, pk):
    propiedad_davb = get_object_or_404(Propiedad, pk=pk)
    if request.method == 'POST':
        propiedad_davb.delete()
        return redirect('propiedad_list')
    return render(request, 'inmobiliaria/propiedad_confirm_delete.html', {'propiedad': propiedad_davb})


@login_required
def editar_propiedad(request, pk):
    propiedad_davb = get_object_or_404(Propiedad, pk=pk)
    if request.method == 'POST':
        form_davb = PropiedadForm(request.POST, instance=propiedad_davb)
        if form_davb.is_valid():
            form_davb.save()
            return redirect('propiedad_list')
    else:
        form_davb = PropiedadForm(instance=propiedad_davb)
    return render(request, 'inmobiliaria/propiedad_form.html', {'form': form_davb, 'propiedad': propiedad_davb})


def generar_pdf_propiedades(request):
    try:
        from reportlab.pdfgen import canvas
        from reportlab.lib.pagesizes import letter
    except ImportError:
        return HttpResponse(
            "Falta instalar la librería reportlab. Ejecuta en tu terminal: pip install reportlab",
            status=500,
            content_type="text/plain; charset=utf-8"
        )

    response_davb = HttpResponse(content_type='application/pdf')
    response_davb['Content-Disposition'] = 'inline; filename="propiedades_DAVB.pdf"'
    pdf_davb = canvas.Canvas(response_davb, pagesize=letter)
    pdf_davb.setTitle("Reporte de Propiedades Inmobiliarias - DAVB")

    width, height = letter
    fecha_generacion_davb = datetime.date.today().strftime("%d/%m/%Y")
    num_pagina_davb = 1

    ruta_imagen_davb = os.path.join(settings.BASE_DIR, 'inmobiliaria', 'static', 'img', 'imghora.jpg')
    if os.path.exists(ruta_imagen_davb):
        pdf_davb.drawImage(ruta_imagen_davb, 65, height - 72, width=45, height=45)

    pdf_davb.setFont("Helvetica-Bold", 16)
    pdf_davb.drawCentredString(width / 2, height - 45, "Lista de Propiedades - Inmobiliaria DAVB")

    # Encabezados de la tabla y línea de separación
    encabezados = ["Nombre", "Tipo", "Fecha de Creación"]
    posiciones_x = [70, 260, 420]
    y = height - 90

    pdf_davb.setFont("Helvetica-Bold", 12)
    for x, encabezado in zip(posiciones_x, encabezados):
        pdf_davb.drawString(x, y, encabezado)

    y -= 10
    pdf_davb.line(70, y, width - 70, y)
    y -= 20

    query_davb = request.GET.get("q")
    if query_davb:
        propiedades_davb = Propiedad.objects.filter(
            Q(nombre__icontains=query_davb) | Q(tipo__icontains=query_davb)
        ).order_by('-fecha_creacion')
    else:
        propiedades_davb = Propiedad.objects.all().order_by('-fecha_creacion')

    pdf_davb.setFont("Helvetica", 11)
    for propiedad in propiedades_davb:
        if y < 60:
            pdf_davb.setFont("Helvetica-Oblique", 10)
            pdf_davb.drawString(70, 30, f"Fecha de generación: {fecha_generacion_davb}")
            pdf_davb.drawRightString(width - 70, 30, f"Página {num_pagina_davb}")
            pdf_davb.showPage()
            num_pagina_davb += 1
            y = height - 50
            pdf_davb.setFont("Helvetica", 11)

        pdf_davb.drawString(70, y, propiedad.nombre[:28])
        pdf_davb.drawString(260, y, propiedad.tipo[:22])
        pdf_davb.drawString(420, y, propiedad.fecha_creacion.strftime("%d/%m/%Y %H:%M"))
        y -= 18

    # Pie de página con fecha y numeración (2a oportunidad)
    pdf_davb.setFont("Helvetica-Oblique", 10)
    pdf_davb.drawString(70, 30, f"Fecha de generación: {fecha_generacion_davb}")
    pdf_davb.drawRightString(width - 70, 30, f"Página {num_pagina_davb}")

    pdf_davb.save()
    return response_davb


def register(request):
    if request.user.is_authenticated:
        return redirect('propiedad_list')

    if request.method == 'POST':
        form_davb = RegistroForm(request.POST)
        if form_davb.is_valid():
            form_davb.save()
            return redirect('login')
    else:
        form_davb = RegistroForm()
    return render(request, 'registration/register.html', {'form': form_davb})