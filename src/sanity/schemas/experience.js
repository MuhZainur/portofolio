export default {
    name: 'experience',
    title: 'Experience',
    type: 'document',
    fields: [
        {
            name: 'company',
            title: 'Company',
            type: 'string',
        },
        {
            name: 'role',
            title: 'Role',
            type: 'string',
        },
        {
            name: 'date',
            title: 'Date Range',
            type: 'string',
            description: 'e.g., 2018 - Present',
        },
        {
            name: 'description',
            title: 'Description Points',
            type: 'array',
            of: [{ type: 'string' }],
        },
    ],
}
