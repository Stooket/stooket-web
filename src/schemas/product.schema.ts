import * as z from 'zod'

//sell form validation
export const NewProductSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, {
      message: 'Product title is required',
    })
    .max(100, { message: 'Exceeds 100 maximum characters' }),
  price: z.coerce
    .number()
    .gte(-1, 'Please enter price')
    .lte(10000, 'Price need to be less than RM10,000'),
  category: z.string().min(1, {
    message: 'Please select appropriate category',
  }),
  // productImages: z
  //   .array(
  //     z.object({
  //       url: z.string().min(1, { message: 'Image URL is required' }),
  //     }),
  //   )
  //   .min(3, { message: 'At least 3 images required' }),
  thumbnail: z
    .string()
    .min(1, {
      message: 'Thumbnail is required',
    })
    .optional(),
  description: z.string().optional(),
})

//edit product validation
export const EditProductSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, {
      message: 'Product title is required',
    })
    .max(100, { message: 'Exceeds 100 maximum characters' }),
  price: z.coerce
    .number()
    .gte(0, 'Please enter price')
    .lte(10000, 'Price need to be less than RM10,000'),
  category: z.string().min(1, {
    message: 'Please select appropriate category',
  }),
  description: z.string().optional(),
})
