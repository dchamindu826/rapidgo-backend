export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    { name: 'name', title: 'Product Name', type: 'string', validation: Rule => Rule.required() },
    { name: 'slug', title: 'Slug (URL)', type: 'slug', options: { source: 'name' }, validation: Rule => Rule.required() },
    { name: 'price', title: 'Price (Rs.)', type: 'number', validation: Rule => Rule.required().min(0) },
    { name: 'image', title: 'Product Image', type: 'image', options: { hotspot: true }, validation: Rule => Rule.required() },
    { name: 'category', title: 'Category', type: 'string', options: { list: ['Video', 'Web', 'PSD', 'Preset'], layout: 'radio' }, validation: Rule => Rule.required() },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'googleDriveLink', title: 'Google Drive Download Link', type: 'url', validation: Rule => Rule.required() },
  ],
}