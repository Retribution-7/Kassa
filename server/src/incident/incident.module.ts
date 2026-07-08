import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { IncidentController } from "./incident.controller";
import { IncidentService } from "./incident.service";

@Module({
  imports: [PrismaModule],
  controllers: [IncidentController],
  providers: [IncidentService],
})
export class IncidentModule {}
