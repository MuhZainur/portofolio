export default {
    name: 'project',
    title: 'Project',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Title',
            type: 'string',
        },
        {
            name: 'desc',
            title: 'Description',
            type: 'text',
            description: 'A brief description of the project.',
        },
        {
            name: 'image',
            title: 'Project Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        },
        {
            name: 'categories',
            title: 'Categories',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                list: [
                    { title: 'Data Analyst', value: 'Data Analyst' },
                    { title: 'Data Science', value: 'Data Science' },
                    { title: 'Machine Learning Engineer', value: 'Machine Learning Engineer' },
                    { title: 'Artificial Intelligence Engineer', value: 'Artificial Intelligence Engineer' },
                ],
            },
        },
        {
            name: 'mediumLink',
            title: 'Medium Article Link',
            type: 'url',
        },
    ],
}
