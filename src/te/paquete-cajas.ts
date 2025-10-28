import { TiendaTeComponent } from "./te.component";

export class PaqueteCajas extends TiendaTeComponent {
	private contenido: TiendaTeComponent[] = [];

	constructor(private nombre: string) {
		super();
	}

	add(componente: TiendaTeComponent): void {
		console.log(`Añado una caja de ${componente.descripcion()}`);
		this.contenido.push(componente);
	}

	obtenerUnidades(): number {
		return this.contenido.reduce(
			(total, componente) => total + componente.obtenerUnidades(),
			0
		);
	}

	descripcion(): string {
		return `Paquete ${this.nombre}`;
	}

	getCantidadComponentes(): number {
		return this.contenido.length;
	}

	getNombre(): string {
		return this.nombre;
	}

	getContenido(): TiendaTeComponent[] {
		return [...this.contenido];
	}
}
