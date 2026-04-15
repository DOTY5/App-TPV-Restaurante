import {
  Component,
  computed,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  QueryList,
  signal,
  ViewChildren,
} from '@angular/core';
import { ProductoService } from './producto-service';
import { CommonModule } from '@angular/common';
import { BotonAtras } from '../../components/boton-atras/boton-atras';
import { ProductoDto } from './productoDto';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { CategoriaDto } from '../categorias/categoriaDto';
import { FormsModule } from '@angular/forms';
import { Ventana } from '../../components/ventana/ventana';
import { Dialog } from '@angular/cdk/dialog';
import { ENTER } from '@angular/cdk/keycodes';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, BotonAtras, ScrollingModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {
  private service = inject(ProductoService);
  private dialog = inject(Dialog);

  public listaProductos = signal<ProductoDto[]>([]);
  public listaCategorias = signal<CategoriaDto[]>([]);
  public cambios = signal<Map<number, ProductoDto>>(new Map());

  public tieneCambios = computed(() => this.cambios().size > 0);

  // 1. Añade las referencias para Precio y Categoría
  @ViewChildren('inNom') inputsNombre!: QueryList<ElementRef>;
  @ViewChildren('inPre') inputsPrecio!: QueryList<ElementRef>;
  @ViewChildren('inCat') inputsCat!: QueryList<ElementRef>;

  @HostListener('window:keydown', ['$event'])
  manejarEnterGlobal(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      const activo = document.activeElement?.tagName;
      if (
        this.dialog.openDialogs.length > 0 ||
        activo === 'INPUT' ||
        activo === 'SELECT' ||
        activo === 'BUTTON'
      )
        return;

      event.preventDefault();
      this.crearFilaVaciaYEnfocar();
    }
  }

  crearFilaVaciaYEnfocar() {
    this.crearFilaVacia();
    // El pequeño delay es vital para que el Virtual Scroll renderice la nueva fila
    setTimeout(() => {
      this.inputsNombre.last?.nativeElement.focus();
    }, 50);
  }

  cambiarCategoria(index: number, prod: ProductoDto, valor: any) {
    // 1. Ejecutamos la lógica que ya tenías para guardar el cambio
    this.registrarCambio(index, prod, 'categoriaId', valor);

    // 2. Solo si el valor es válido (distinto de 0), saltamos a la nueva fila
    if (valor !== '0') {
      this.crearFilaVaciaYEnfocar();
    }
  }

  ngOnInit(): void {
    this.service.getCategorias().subscribe((cats) => {
      this.listaCategorias.set(cats);
      this.cargar();
    });
  }

  cargar(): void {
    this.listaProductos.set([]);
    this.cambios.set(new Map());
    this.service.getProductos().subscribe((prods) => this.listaProductos.set(prods));
  }

  crearFilaVacia(): void {
    const actuales = this.listaProductos();
    const maxId = actuales.reduce(
      (max, p, i) => Math.max(max, this.cambios().get(i)?.id ?? p.id),
      0,
    );

    this.listaProductos.update((list) => [
      ...list,
      { id: maxId + 1, nombre: '', precio: 0, categoriaId: 0, temp: true } as any,
    ]);
  }

  registrarCambio(index: number, prodOriginal: ProductoDto, campo: keyof ProductoDto, valor: any) {
    const nuevosCambios = new Map(this.cambios());
    const llave = index;
    const editado = nuevosCambios.get(llave) || { ...prodOriginal };

    if (campo === 'precio') editado.precio = parseFloat(valor) || 0;
    else if (campo === 'categoriaId' || campo === 'id')
      (editado as any)[campo] = parseInt(valor, 10) || 0;
    else (editado as any)[campo] = valor;

    const esIgual = JSON.stringify(editado) === JSON.stringify(prodOriginal);

    if (esIgual) {
      nuevosCambios.delete(llave);
    } else {
      nuevosCambios.set(llave, editado);
    }

    this.cambios.set(nuevosCambios);
  }

  public estadoValidacion = computed(() => {
    const productos = this.listaProductos();
    const cambiosMap = this.cambios();

    const idsVistos = new Set<number>();
    const idsDuplicados = new Set<number>();

    const errores = { duplicados: false, nombres: false, precios: false, categorias: false };

    productos.forEach((p, i) => {
      const editado = cambiosMap.get(i) || p;

      if (editado.id !== 0) {
        if (idsVistos.has(editado.id)) {
          idsDuplicados.add(editado.id);
          errores.duplicados = true;
        }
        idsVistos.add(editado.id);
      }

      if (!editado.nombre || editado.nombre.trim() === '') errores.nombres = true;
      if (editado.precio <= 0) errores.precios = true;
      if (editado.categoriaId === 0) errores.categorias = true;
    });

    return {
      errores,
      idsDuplicados,
      invalido: errores.duplicados || errores.nombres || errores.precios || errores.categorias,
    };
  });

  guardarTodo() {
    this.service.saveAll(Array.from(this.cambios().values())).subscribe(() => {
      alert('¡Todo guardado con éxito!');
      this.cargar();
    });
  }

  borrar(prod: any, index: number) {
    if (prod.temp) {
      this.listaProductos.update((lista) => lista.filter((p) => p !== prod));
      this.limpiarCambioDeFila(index);
      return;
    }

    if (this.cambios().has(index)) {
      this.limpiarCambioDeFila(index);
      return;
    }

    const dialogRef = this.dialog.open<boolean>(Ventana, {
      data: {
        title: 'Confirmar eliminación',
        message: `¿Deseas eliminar ${prod.nombre}?`,
        btnClass: 'btn-danger',
      },
      disableClose: true,
    });

    dialogRef.closed.subscribe((result) => {
      if (result) this.service.delete(prod.id!).subscribe(() => this.cargar());
    });
  }

  private limpiarCambioDeFila(index: number) {
    const nuevosCambios = new Map(this.cambios());
    nuevosCambios.delete(index);
    this.cambios.set(nuevosCambios);
  }
}
