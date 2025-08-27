import { NextApiRequest, NextApiResponse } from 'next';

const tools = [
    { id: 1, name: 'Adobe Premiere Pro', description: 'Professional video editing software.' },
    { id: 2, name: 'Final Cut Pro', description: 'Video editing software for macOS.' },
    { id: 3, name: 'DaVinci Resolve', description: 'Comprehensive video editing and color correction tool.' },
    { id: 4, name: 'After Effects', description: 'Motion graphics and visual effects software.' },
    { id: 5, name: 'Camtasia', description: 'Screen recording and video editing software.' },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        res.status(200).json(tools);
    } else {
        res.setHeader('Allow', ['GET']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}