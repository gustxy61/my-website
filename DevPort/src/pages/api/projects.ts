import { NextApiRequest, NextApiResponse } from 'next';

const projects = [
    {
        id: 1,
        title: 'Project One',
        description: 'A brief description of Project One.',
        tools: ['Tool A', 'Tool B'],
        link: 'https://example.com/project-one',
    },
    {
        id: 2,
        title: 'Project Two',
        description: 'A brief description of Project Two.',
        tools: ['Tool C', 'Tool D'],
        link: 'https://example.com/project-two',
    },
    {
        id: 3,
        title: 'Project Three',
        description: 'A brief description of Project Three.',
        tools: ['Tool E', 'Tool F'],
        link: 'https://example.com/project-three',
    },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        res.status(200).json(projects);
    } else {
        res.setHeader('Allow', ['GET']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}