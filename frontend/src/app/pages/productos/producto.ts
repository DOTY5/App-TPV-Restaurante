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
import { ProductoDto } from './producto-dto';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { CategoriaDto } from '../categoria/categoria-dto';
import { FormsModule } from '@angular/forms';
import { Ventana } from '../../components/ventana/ventana';
import { Dialog } from '@angular/cdk/dialog';
import { Select } from '../../components/select/select';
import { CategoriaService } from '../categoria/categoria-service';
import { BarraHeramientas } from '../../components/barra-heramientas/barra-heramientas';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, ScrollingModule, FormsModule, Select, BarraHeramientas],
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})
export class Producto implements OnInit {
  private proService = inject(ProductoService);
  private catService = inject(CategoriaService);
  private dialog = inject(Dialog);

  public listaProductos = signal<ProductoDto[]>([]);
  public listaCategorias = signal<CategoriaDto[]>([]);
  public cambios = signal<Map<number, ProductoDto>>(new Map());
  public guardadoExitoso = signal(false);
  public cargando = signal(false);
  public filtroCategoria = signal<number>(0);

  public tieneCambios = computed(() => this.cambios().size > 0);

  private idTempCounter = 0;

  @ViewChildren('inNom') inputsNombre!: QueryList<ElementRef>;
  @ViewChildren('inPre') inputsPrecio!: QueryList<ElementRef>;
  @ViewChildren('inCat') inputsCat!: QueryList<ElementRef>;

  @HostListener('window:keydown', ['$event'])
  manejarTeclas(event: KeyboardEvent) {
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

  ngOnInit(): void {
    this.catService.getCategorias().subscribe((cats) => {
      this.listaCategorias.set(cats);
      this.cargar();
    });
  }

  crearFilaVaciaYEnfocar() {
    this.crearFilaVacia();
    setTimeout(() => {
      const ultimoInput = this.inputsNombre.last?.nativeElement;
      if (ultimoInput) {
        ultimoInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        ultimoInput.focus();
      }
    }, 100);
  }

  saltarAInput(destino: 'precio' | 'categoria', index: number) {
    setTimeout(() => {
      if (destino === 'precio') {
        const inputPrecio = this.inputsPrecio.toArray()[index]?.nativeElement;
        if (inputPrecio) {
          inputPrecio.focus();
          setTimeout(() => inputPrecio.select(), 10);
        }
      } else if (destino === 'categoria') {
        const selectCat = this.inputsCat.toArray()[index]?.nativeElement;
        if (selectCat) {
          selectCat.focus();
        }
      }
    }, 0);
  }

  cambiarCategoria(id: number, prod: ProductoDto, valor: any) {
    this.registrarCambio(id, prod, 'categoriaId', valor);
    if (valor !== '0') (document.activeElement as HTMLElement)?.blur();
  }

  cargar(): void {
    this.cargando.set(true);
    this.filtroCategoria.set(0);
    this.proService.getProductos().subscribe({
      next: (prods) => {
        this.listaProductos.set(prods);
        this.cambios.set(new Map());
        setTimeout(() => this.cargando.set(false), 500);
      },
      error: () => this.cargando.set(false),
    });
  }

  crearFilaVacia(): void {
    const todosLosProductos = this.listaProductos();
    const filtroActual = this.filtroCategoria();

    const maxCodigo = todosLosProductos.reduce((max, p) => {
      const editado = this.cambios().get(p.id);
      const codigoActual = Number(editado ? editado.codigo : p.codigo) || 0;
      return Math.max(max, codigoActual);
    }, 0);

    const nuevaFila: ProductoDto = {
      id: --this.idTempCounter,
      codigo: (maxCodigo + 1).toString(),
      nombre: '',
      precio: 0,
      estado: 1,
      categoriaId: filtroActual,
      temp: true,
    };

    this.listaProductos.update((list) => [...list, nuevaFila]);
  }

  public listaFiltrada = computed(() => {
    const filtro = this.filtroCategoria();
    const productos = this.listaProductos();
    const cambiosMap = this.cambios();

    if (filtro === 0) return productos;

    return productos.filter((p) => {
      const editado = cambiosMap.get(p.id);
      const catIdActual = editado ? editado.categoriaId : p.categoriaId;
      return catIdActual === filtro || catIdActual === 0;
    });
  });

  registrarCambio(id: number, prodOriginal: ProductoDto, campo: keyof ProductoDto, valor: any) {
    this.cambios.update((mapActual) => {
      const nuevosCambios = new Map(mapActual);
      const editado = { ...(nuevosCambios.get(id) || prodOriginal) };

      if (campo === 'precio') editado.precio = parseFloat(valor) || 0;
      else if (campo === 'codigo') editado.codigo = String(valor);
      else if (campo === 'categoriaId' || campo === 'estado')
        (editado as any)[campo] = parseInt(valor, 10) || 0;
      else (editado as any)[campo] = valor;

      if (prodOriginal.temp) nuevosCambios.set(id, editado as ProductoDto);
      else {
        const { temp, ...datosEditados } = editado;
        const { temp: t, ...datosOriginales } = prodOriginal;

        if (JSON.stringify(datosEditados) === JSON.stringify(datosOriginales))
          nuevosCambios.delete(id);
        else nuevosCambios.set(id, editado as ProductoDto);
      }
      return nuevosCambios;
    });
  }

  public estadoValidacion = computed(() => {
    const productos = this.listaProductos();
    const cambiosMap = this.cambios();
    const codigosVistos = new Map<string, number>();
    const idsDuplicados = new Set<string>();
    const errores = { duplicados: false, nombres: false, categorias: false };

    productos.forEach((p) => {
      const editado = cambiosMap.get(p.id) || p;
      const codStr = String(editado.codigo).trim();

      if (codStr !== '' && codStr !== '0') {
        if (codigosVistos.has(codStr) && codigosVistos.get(codStr) !== p.id) {
          idsDuplicados.add(codStr);
          errores.duplicados = true;
        }
        codigosVistos.set(codStr, p.id);
      }

      if (!editado.nombre || editado.nombre.trim() === '') errores.nombres = true;
      if (editado.categoriaId === 0) errores.categorias = true;
    });

    return {
      errores,
      idsDuplicados,
      invalido: errores.duplicados || errores.nombres || errores.categorias,
    };
  });

  guardarTodo() {
    this.proService.saveAll(Array.from(this.cambios().values())).subscribe(() => {
      this.cargar();
      this.guardadoExitoso.set(true);

      setTimeout(() => this.guardadoExitoso.set(false), 3000);
    });
  }

  borrar(prod: ProductoDto) {
    const { id, temp, nombre } = prod;

    if (temp || this.cambios().has(id)) {
      if (temp) this.listaProductos.update((l) => l.filter((p) => p.id !== id));
      this.limpiarCambioDeFila(id);
      return;
    }

    this.dialog
      .open<boolean>(Ventana, {
        data: {
          title: 'Confirmar eliminación',
          message: `¿Deseas eliminar ${nombre}?`,
          btnClass: 'btn-danger',
        },
      })
      .closed.subscribe((confirm) => {
        if (confirm) this.proService.delete(id!).subscribe(() => this.cargar());
      });
  }

  descartarTodosLosCambios() {
    this.dialog
      .open<boolean>(Ventana, {
        data: {
          title: 'Descartar cambios',
          message: `¿Estás seguro de que quieres cancelar los ${this.cambios().size} cambios pendientes?`,
          btnClass: 'btn-warning',
        },
      })
      .closed.subscribe((confirm) => {
        if (confirm) {
          this.listaProductos.update((list) => list.filter((p) => !p.temp));
          this.cambios.set(new Map());
        }
      });
  }

  private limpiarCambioDeFila(key: number) {
    this.cambios.update((map) => {
      const nuevo = new Map(map);
      nuevo.delete(key);
      return nuevo;
    });
  }

  public listaCategoriasConTodo = computed(() => [
    { id: 0, nombre: 'Todo' },
    ...this.listaCategorias(),
  ]);

  obtenerEtiquetaFiltro(id: number): string {
    const cat = this.listaCategoriasConTodo().find((c) => c.id === id);
    return cat ? cat.nombre : 'Todo';
  }

  obtenerEtiquetaFila(prod: ProductoDto): string {
    const idCat = this.cambios().get(prod.id)?.categoriaId ?? prod.categoriaId;
    if (idCat === 0) return '---';
    const cat = this.listaCategorias().find((c) => c.id === idCat);
    return cat ? cat.nombre : '---';
  }
}
