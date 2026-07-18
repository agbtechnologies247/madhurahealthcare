import { type SchemaTypeDefinition } from "sanity";
import { categoryType } from "./category";
import { productType } from "./product";
import { testimonialType } from "./testimonial";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categoryType, productType, testimonialType],
};
