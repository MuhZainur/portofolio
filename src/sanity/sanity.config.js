import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { schemaTypes } from './schemas'

export default defineConfig({
    name: 'default',
    title: 'Portfolio Admin',

    projectId: 'w6ivsqd0', // User provided
    dataset: 'production',
    basePath: '/admin',

    plugins: [deskTool()],

    schema: {
        types: schemaTypes,
    },
})
