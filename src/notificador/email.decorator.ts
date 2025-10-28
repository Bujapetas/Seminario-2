import { NotificadorDecorator } from "./notificador.decorator";

export class EmailDecorator extends NotificadorDecorator {
	obtenerUnidades(): number {
		const unidades = super.obtenerUnidades();
		console.log(`[EMAIL] Notificando envío de ${unidades} unidades de té.`);
		return unidades;
	}

	descripcion(): string {
		return `${super.descripcion()} (con notificación por Email)`;
	}
}
