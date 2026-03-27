import { useState } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link } from '@inertiajs/react';
import Header from '@/Components/Header/Header';
// import Navigation from '@/Components/Layouts/Navigation';

export default function Authenticated({ user, header, title, subTitle = "", page, children }) {
    // const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <>
            {/* <Header user={user} header={header} title={title} subTitle={subTitle} /> */}
            <Navigation p={p} />
            {/* <main>{children}</main> */}
            {children}
        </>
    );
}
