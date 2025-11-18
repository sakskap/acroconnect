
import { Pose, Flow, Session, Difficulty } from '../types';

export const mockPoses: Pose[] = [
  { id: 'p1', name: 'Bird', difficulty: Difficulty.Beginner, imageUrl: 'https://picsum.photos/seed/bird/400/300', createdBy: 'AcroConnect' },
  { id: 'p2', name: 'Throne', difficulty: Difficulty.Beginner, imageUrl: 'https://picsum.photos/seed/throne/400/300', createdBy: 'AcroConnect' },
  { id: 'p3', name: 'High Flying Whale', difficulty: Difficulty.Beginner, imageUrl: 'https://picsum.photos/seed/whale/400/300', createdBy: 'AcroConnect' },
  { id: 'p4', name: 'Star', difficulty: Difficulty.Intermediate, imageUrl: 'https://picsum.photos/seed/star/400/300', createdBy: 'AcroConnect' },
  { id: 'p5', name: 'Reverse Star', difficulty: Difficulty.Intermediate, imageUrl: 'https://picsum.photos/seed/revstar/400/300', createdBy: 'AcroConnect' },
  { id: 'p6', name: 'Shoulder Stand', difficulty: Difficulty.Intermediate, imageUrl: 'https://picsum.photos/seed/shoulder/400/300', createdBy: 'AcroConnect' },
  { id: 'p7', name: 'Hand to Hand', difficulty: Difficulty.Advanced, imageUrl: 'https://picsum.photos/seed/h2h/400/300', createdBy: 'AcroConnect' },
  { id: 'p8', name: 'Foot to Hand', difficulty: Difficulty.Advanced, imageUrl: 'https://picsum.photos/seed/f2h/400/300', createdBy: 'AcroConnect' },
  { id: 'p9', name: 'Crocodile', difficulty: Difficulty.Master, imageUrl: 'https://picsum.photos/seed/croc/400/300', createdBy: 'AcroConnect' },
];

export const mockFlows: Flow[] = [
  { id: 'f1', name: 'Ninja Star', difficulty: Difficulty.Intermediate, imageUrl: 'https://picsum.photos/seed/ninja/400/300', sequence: ['Star', 'Reverse Star', 'Bat'], createdBy: 'AcroConnect' },
  { id: 'f2', name: 'Four Step', difficulty: Difficulty.Intermediate, imageUrl: 'https://picsum.photos/seed/fourstep/400/300', sequence: ['Throne', 'Bird', 'High Flying Whale'], createdBy: 'AcroConnect' },
  { id: 'f3', name: 'Corkscrew', difficulty: Difficulty.Advanced, imageUrl: 'https://picsum.photos/seed/corkscrew/400/300', sequence: ['Shoulder Stand', 'Catherine\'s Wheel'], createdBy: 'AcroConnect' },
  { id: 'f4', name: 'Basic Pop', difficulty: Difficulty.Beginner, imageUrl: 'https://picsum.photos/seed/pop/400/300', sequence: ['Bird', 'Throne Pop', 'Bird'], createdBy: 'AcroConnect' },
];

export const mockSessions: Session[] = [
  {
    id: 's1',
    date: '2023-10-26T10:00:00Z',
    duration: 60,
    practicedPoses: ['p1', 'p2', 'p4'],
    practicedFlows: ['f4'],
    notes: 'Felt really solid in Bird today. Star is getting more stable.',
  },
  {
    id: 's2',
    date: '2023-10-24T18:30:00Z',
    duration: 90,
    practicedPoses: ['p4', 'p5', 'p6'],
    practicedFlows: ['f1'],
    notes: 'Worked on Ninja Star for the first time. The transitions are tricky!',
  },
];
