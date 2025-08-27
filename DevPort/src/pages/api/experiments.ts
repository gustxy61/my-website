import { NextApiRequest, NextApiResponse } from 'next';

const experiments = [
    {
        id: 1,
        title: 'Video Speed Manipulation',
        description: 'Experimenting with different video speeds to create dynamic effects.',
        tools: ['Adobe Premiere Pro', 'After Effects'],
    },
    {
        id: 2,
        title: 'Color Grading Techniques',
        description: 'Testing various color grading techniques to enhance video aesthetics.',
        tools: ['DaVinci Resolve'],
    },
    {
        id: 3,
        title: 'Transition Effects',
        description: 'Creating unique transition effects between video clips.',
        tools: ['Final Cut Pro', 'Adobe Premiere Pro'],
    },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        res.status(200).json(experiments);
    } else {
        res.setHeader('Allow', ['GET']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}