import { TiendaTeComponent } from "./te.component";

export class CajaTe extends TiendaTeComponent {
	constructor(private tipo: "Blanco" | "Verde") {
		super();
	}

	obtenerUnidades(): number {
		return this.tipo === "Blanco" ? 60 : 24;
	}

	descripcion(): string {
		return `Caja de Té ${this.tipo}`;
	}

	getTipo(): "Blanco" | "Verde" {
		return this.tipo;
	}
}
