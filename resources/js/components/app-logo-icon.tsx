import { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    const { name } = usePage<SharedData>().props;
    return (
        <img src="/logo_aac.png" alt={name} />
    );
}
