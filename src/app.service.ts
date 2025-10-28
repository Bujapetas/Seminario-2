import { Injectable } from "@nestjs/common";
import { TeService } from "./te/te.service";

@Injectable()
export class AppService {
	constructor(private readonly teService: TeService) {}

	getHello(): string {
		this.teService.ejecutarTodasLasDemos();
		return "¡Demostración de patrones Composite y Decorator ejecutada! Revisa la consola para ver los resultados.";
	}
}
