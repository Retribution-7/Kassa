import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { Roles } from "../auth/decorators/roles.decorator";
import { RolesGuard } from "../auth/guards/roles.guard";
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

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("admin", "superadmin")
  @Get()
  async findAll() {
    return this.incidentService.findAll();
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("admin", "superadmin")
  @Post(":id/resolve")
  async resolve(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ResolveIncidentDto,
    @Req() req,
  ) {
    const adminId = req.user.sub;
    return this.incidentService.resolve(id, dto, adminId);
  }
}
