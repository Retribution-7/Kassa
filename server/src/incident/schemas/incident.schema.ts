import { createZodDto } from "nestjs-zod";
import z from "zod";

export enum IncidentReason {
  WEIGHT_MISMATCH = "WEIGHT_MISMATCH",
  ITEM_NOT_PLACED = "ITEM_NOT_PLACED",
  ITEM_WEIGHT_MISMATCH = "ITEM_WEIGHT_MISMATCH",
}

export enum IncidentResolution {
  CONFIRM = "confirm",
  REMOVE_ITEM = "remove_item",
  CLEAR = "clear",
  OVERRIDE = "override",
}

export enum CartStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
}

export const CartItemSnapshotSchema = z.object({
  productId: z.uuid(),
  productName: z.string(),
  barcode: z.string(),
  price: z.number(),
  quantity: z.number(),
  unit: z.enum(["PCS", "KG"]),
  weightGrams: z.number().int(),
  subtotal: z.number(),
  status: z.enum(CartStatus),
});

export const CartSnapshotSchema = z.object({
  items: z.array(CartItemSnapshotSchema),
  totalWeight: z.number().int(),
  totalAmount: z.number(),
});

export const CreateIncidentSchema = z.object({
  reason: z.enum(IncidentReason),
  expectedWeight: z.number().int(),
  actualWeight: z.number().int(),
  transactionId: z.uuid().optional(),
  cartSnapshot: CartSnapshotSchema,
});

export const ResolveIncidentSchema = z.object({
  resolution: z.enum(IncidentResolution),
  resolvedById: z.uuid(),
});

export class CreateIncidentDto extends createZodDto(CreateIncidentSchema) {}
export class ResolveIncidentDto extends createZodDto(ResolveIncidentSchema) {}
