import { NestFactory } from "@nestjs/core";
import helmet from "helmet";
import { ZodValidationPipe } from "nestjs-zod";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ZodValidationPipe());
  app.setGlobalPrefix("api");
  app.enableCors();
  app.use(helmet());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
