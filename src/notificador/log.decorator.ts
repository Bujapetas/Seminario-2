import { NotificadorDecorator } from "./notificador.decorator";

export class LogDecorator extends NotificadorDecorator {
	obtenerUnidades(): number {
		const unidades = super.obtenerUnidades();
		const timestamp = new Date().toISOString();
		console.log(`[LOG] ${timestamp} - Envío registrado: ${unidades} unidades de té`);
		console.log(`[LOG] Componente: ${super.descripcion()}`);
		return unidades;
	}

	descripcion(): string {
		return `${super.descripcion()} (con logging habilitado)`;
	}
}
