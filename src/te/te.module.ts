import { Module } from "@nestjs/common";
import { TeService } from "./te.service";

@Module({
	providers: [TeService],
	exports: [TeService],
})
export class TeModule {}
