import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import {
  CreateIncidentDto,
  ResolveIncidentDto,
} from "./schemas/incident.schema";

@Injectable()
export class IncidentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateIncidentDto) {
    return this.prisma.weightIncident.create({
      data: {
        reason: dto.reason,
        expectedWeight: dto.expectedWeight,
        actualWeight: dto.actualWeight,
        transactionId: dto.transactionId ?? null,
        cartSnapshot: dto.cartSnapshot,
      },
    });
  }

  async findAll() {
    return this.prisma.weightIncident.findMany({
      include: {
        resolvedBy: {
          select: { id: true, name: true, role: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async resolve(id: string, dto: ResolveIncidentDto) {
    const incident = await this.prisma.weightIncident.findUnique({
      where: { id },
    });

    if (!incident) {
      throw new NotFoundException(`Incident ${id} not found`);
    }

    if (incident.resolvedAt) {
      throw new ConflictException(`Incident ${id} is already resolved`);
    }

    const admin = await this.prisma.admin.findUnique({
      where: { id: dto.resolvedById },
    });

    if (!admin) {
      throw new NotFoundException(`Admin ${dto.resolvedById} not found`);
    }

    return this.prisma.weightIncident.update({
      where: { id },
      data: {
        resolution: dto.resolution,
        resolvedById: dto.resolvedById,
        resolvedAt: new Date(),
      },
    });
  }
}
