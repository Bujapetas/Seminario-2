import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { TeModule } from "./te/te.module";

@Module({
	imports: [TeModule],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
