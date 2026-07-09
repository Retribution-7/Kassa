import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from "@nestjs/common";
import { IncidentService } from "./incident.service";
import {
  CreateIncidentDto,
  ResolveIncidentDto,
} from "./schemas/incident.schema";

@Controller("incidents")
export class IncidentController {
  constructor(private readonly incidentService: IncidentService) {}

  @Post()
  async create(@Body() dto: CreateIncidentDto) {
    return this.incidentService.create(dto);
  }

  @Get()
  async findAll() {
    return this.incidentService.findAll();
  }

  @Post(":id/resolve")
  async resolve(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ResolveIncidentDto,
  ) {
    return this.incidentService.resolve(id, dto);
  }
}
