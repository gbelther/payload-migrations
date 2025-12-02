import { CollectionConfig } from 'payload'

export const Product: CollectionConfig = {
  slug: 'products',
  fields: [
    {
      name: 'name',
      label: 'Produto',
      type: 'text',
      required: true,
    },
    {
      name: 'store',
      label: 'Loja',
      type: 'relationship',
      relationTo: 'store',
      required: true,
    },
  ],
}
