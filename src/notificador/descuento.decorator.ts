import { NotificadorDecorator } from "./notificador.decorator";

export class DescuentoDecorator extends NotificadorDecorator {
	obtenerUnidades(): number {
		const unidades = super.obtenerUnidades();
		let descuento = 0;

		if (unidades >= 200) {
			descuento = 0.15;
			console.log(
				`[DESCUENTO] Aplicando 15% de descuento por volumen (${unidades} unidades)`
			);
		} else if (unidades >= 100) {
			descuento = 0.1;
			console.log(
				`[DESCUENTO] Aplicando 10% de descuento por volumen (${unidades} unidades)`
			);
		} else if (unidades >= 50) {
			descuento = 0.05;
			console.log(`[DESCUENTO] Aplicando 5% de descuento por volumen (${unidades} unidades)`);
		}

		if (descuento > 0) {
			const unidadesConDescuento = Math.floor(unidades * (1 - descuento));
			console.log(
				`[DESCUENTO] Unidades originales: ${unidades}, con descuento: ${unidadesConDescuento}`
			);
			return unidadesConDescuento;
		}

		return unidades;
	}

	descripcion(): string {
		return `${super.descripcion()} (con descuento por volumen)`;
	}
}
