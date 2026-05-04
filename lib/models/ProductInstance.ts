import mongoose, { Schema, models, model } from "mongoose";

export enum ProductType {
  AI_SALES_ASSISTANT = "AI_SALES_ASSISTANT",
  AI_SUPPORT = "AI_SUPPORT",
}

export interface IIntegration {
  name: string;
  enabled: boolean;
  mockData?: any; // ✅ FIXED (was string)
}

const IntegrationSchema = new Schema<IIntegration>({
  name: String,
  enabled: Boolean,
  mockData: Schema.Types.Mixed, // ✅ FIXED
});

const ProductInstanceSchema = new Schema(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    productType: {
      type: String,
      enum: Object.values(ProductType),
      required: true,
    },

    nameSpace: {
      type: String,
      required: true,
    },

    integrations: [IntegrationSchema],
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const ProductInstance =
  models.ProductInstance ||
  model("ProductInstance", ProductInstanceSchema);

export default ProductInstance;