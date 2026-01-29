export type * from './auth';
export type * from './navigation';
export type * from './ui';

import type { Auth } from './auth';

export type SharedData = {
    name: string;
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
};

export type Category = {
    id: number;
    category: string;
};

export type Action = {
    id: number;
    text: string;
    category_id: number;
    category: string;
    image: string;
    audio: string;
};
