import { CollectionConfig } from 'payload'

export const Store: CollectionConfig = {
  slug: 'store',
  fields: [
    {
      name: 'name',
      label: 'Nome',
      type: 'text',
      required: true,
    },
  ],
}
