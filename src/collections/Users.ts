import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      label: 'Nome',
      type: 'text',
      defaultValue: '',
      required: true,
    },
    {
      name: 'age',
      label: 'Idade',
      type: 'number',
    },
  ],
}
