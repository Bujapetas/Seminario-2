import { NotificadorDecorator } from "./notificador.decorator";

export class SmsDecorator extends NotificadorDecorator {
	obtenerUnidades(): number {
		const unidades = super.obtenerUnidades();
		console.log(`[SMS] Notificando envío de ${unidades} unidades de té.`);
		return unidades;
	}

	descripcion(): string {
		return `${super.descripcion()} (con notificación por SMS)`;
	}
}
