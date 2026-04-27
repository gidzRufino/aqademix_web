export default {
    name: 'service',
    type: 'document',
    title: 'Services',
    fields: [
      {
        name: 'title',
        type: 'string',
        title: 'Service Title'
      },
      {
        name: 'description',
        type: 'text',
        title: 'Description'
      },
      {
        name: 'icon',
        type: 'string',
        title: 'Icon (Font Awesome class)',
        description: 'Example: fa-solid fa-code'
      },
      {
        name: 'image',
        type: 'image',
        title: 'Service Image',
        options: {
          hotspot: true
        }
      },
      {
        name: 'order',
        type: 'number',
        title: 'Display Order'
      }
    ]
  }