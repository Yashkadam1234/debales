// lib/models/DashboardConfig.ts

import mongoose, { Schema, Document, models, model } from "mongoose";
import { z } from "zod";

/* ================= TYPES ================= */

export enum WidgetType {
  STATS_CARD = "stats_card",
  CHART = "chart",
  TABLE = "table",
  METRIC = "metric",
}

export interface IWidget {
  id: string;
  type: WidgetType;
  label: string;
  dataKey: string;
  order: number;
  visible: boolean;
}

export interface ISection {
  id: string;
  title: string;
  order: number;
  widgets: IWidget[];
}

export interface IDashboardConfig extends Document {
  projectId: mongoose.Types.ObjectId;
  title: string;
  sections: ISection[];
  createdAt: Date;
}

/* ================= ZOD ================= */

export const WidgetZod = z.object({
  id: z.string(),
  type: z.enum(["stats_card", "chart", "table", "metric"]),
  label: z.string(),
  dataKey: z.string(),
  order: z.number(),
  visible: z.boolean(),
});

export const SectionZod = z.object({
  id: z.string(),
  title: z.string(),
  order: z.number(),
  widgets: z.array(WidgetZod),
});

export const DashboardConfigSchemaZod = z.object({
  projectId: z.string(),
  title: z.string().min(1),
  sections: z.array(SectionZod),
});

/* ================= MONGOOSE ================= */

const WidgetSchema = new Schema<IWidget>(
  {
    id: { type: String, required: true },
    type: {
      type: String,
      enum: Object.values(WidgetType),
      required: true,
    },
    label: { type: String, required: true },
    dataKey: { type: String, required: true },
    order: { type: Number, required: true },
    visible: { type: Boolean, default: true },
  },
  { _id: false } // prevent nested _id
);

const SectionSchema = new Schema<ISection>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    order: { type: Number, required: true },
    widgets: { type: [WidgetSchema], default: [] },
  },
  { _id: false }
);

const DashboardConfigSchema = new Schema<IDashboardConfig>(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true, // 🔥 IMPORTANT for multi-tenant queries
    },
    title: { type: String, required: true },
    sections: { type: [SectionSchema], default: [] },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    strict: true,
  }
);

/* ================= MODEL ================= */

export const DashboardConfig =
  models.DashboardConfig ||
  model<IDashboardConfig>("DashboardConfig", DashboardConfigSchema);