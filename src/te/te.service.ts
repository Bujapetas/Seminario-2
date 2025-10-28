import { Injectable } from "@nestjs/common";
import { CajaTe } from "./caja-te";
import { PaqueteCajas } from "./paquete-cajas";
import { EmailDecorator } from "../notificador/email.decorator";
import { SmsDecorator } from "../notificador/sms.decorator";
import { LogDecorator } from "../notificador/log.decorator";
import { DescuentoDecorator } from "../notificador/descuento.decorator";

@Injectable()
export class TeService {
	ejecutarDemo(): void {
		console.log("\n=== DEMO EMPAQUETADOR DE TÉ (Patrón Composite) ===");

		const paquete1 = new PaqueteCajas("Cliente1");
		paquete1.add(new CajaTe("Blanco"));
		paquete1.add(new CajaTe("Blanco"));
		paquete1.add(new CajaTe("Verde"));
		console.log(`Este paquete consta de ${paquete1.obtenerUnidades()} unidades`);

		const paquete2 = new PaqueteCajas("Cliente2");
		paquete2.add(new CajaTe("Verde"));
		paquete2.add(new CajaTe("Verde"));
		paquete2.add(new CajaTe("Blanco"));
		console.log(`Este paquete consta de ${paquete2.obtenerUnidades()} unidades`);

		const envioAsia = new PaqueteCajas("Asia");
		envioAsia.add(paquete1);
		envioAsia.add(paquete2);
		console.log(`Este paquete consta de ${envioAsia.obtenerUnidades()} unidades`);
		console.log(`El envío a Asia contiene ${envioAsia.obtenerUnidades()} unidades de té`);
	}

	ejecutarDemoDecorator(): void {
		console.log("\n=== DEMO NOTIFICACIONES (Patrón Decorator) ===");

		const paqueteBasico = new PaqueteCajas("Demo Decorator");
		paqueteBasico.add(new CajaTe("Blanco"));
		paqueteBasico.add(new CajaTe("Verde"));
		paqueteBasico.add(new CajaTe("Blanco"));

		const envioConNotificacion = new EmailDecorator(new SmsDecorator(paqueteBasico));

		console.log(`Total de unidades: ${envioConNotificacion.obtenerUnidades()}`);
		console.log(`Descripción: ${envioConNotificacion.descripcion()}`);
	}

	ejecutarDemoAvanzado(): void {
		console.log("\n=== DEMO AVANZADO (Múltiples Decoradores) ===");

		const paqueteGrande = new PaqueteCajas("Paquete Grande");

		for (let i = 0; i < 5; i++) {
			paqueteGrande.add(new CajaTe("Blanco"));
			paqueteGrande.add(new CajaTe("Verde"));
		}

		const envioCompleto = new LogDecorator(
			new DescuentoDecorator(new EmailDecorator(new SmsDecorator(paqueteGrande)))
		);

		console.log(`\nProcesando envío completo:`);
		console.log(`Total de unidades: ${envioCompleto.obtenerUnidades()}`);
		console.log(`Descripción: ${envioCompleto.descripcion()}`);
	}

	ejecutarTodasLasDemos(): void {
		this.ejecutarDemo();
		this.ejecutarDemoDecorator();
		this.ejecutarDemoAvanzado();
	}
}
