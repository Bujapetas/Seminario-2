import { TiendaTeComponent } from "../te/te.component";

export abstract class NotificadorDecorator extends TiendaTeComponent {
	constructor(protected componente: TiendaTeComponent) {
		super();
	}

	obtenerUnidades(): number {
		return this.componente.obtenerUnidades();
	}

	descripcion(): string {
		return this.componente.descripcion();
	}
}
