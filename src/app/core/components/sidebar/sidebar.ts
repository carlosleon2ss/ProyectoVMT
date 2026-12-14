import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  nombre: string;
  ruta: string;
  icono: string;
}

interface MenuSection {
  titulo: string;
  items: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  secciones: MenuSection[] = [
    {
      titulo: 'GENERAL',
      items: [
        { nombre: 'Dashboard', ruta: '/dashboard', icono: 'dashboard' }
      ]
    },
    {
      titulo: 'TALENTO',
      items: [
        { nombre: 'Colaboradores', ruta: '/colaboradores', icono: 'users' },
        { nombre: 'Clientes', ruta: '/clientes', icono: 'building' },
        { nombre: 'Plan de Carrera', ruta: '/plan-carrera', icono: 'graduation' },
        { nombre: 'Evaluaciones', ruta: '/evaluaciones', icono: 'star' }
      ]
    },
    {
      titulo: 'INTELIGENCIA',
      items: [
        { nombre: 'Análisis', ruta: '/analisis', icono: 'chart' },
        { nombre: 'Reportes', ruta: '/reportes', icono: 'file' }
      ]
    },
    {
      titulo: 'ADMINISTRACIÓN',
      items: [
        { nombre: 'Gestión de usuarios', ruta: '/usuarios', icono: 'shield' },
        { nombre: 'Catálogo Tecnologías', ruta: '/tecnologias', icono: 'cpu' }
      ]
    }
  ];
}