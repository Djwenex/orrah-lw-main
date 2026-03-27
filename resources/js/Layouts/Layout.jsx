

// import { useState } from 'react';
// import ApplicationLogo from '@/Components/ApplicationLogo';
// import Dropdown from '@/Components/Dropdown';
// import NavLink from '@/Components/NavLink';
// import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
// import { Link } from '@inertiajs/react';
import Header from '@/Components/Header/Header';
import Navigation from '@/Components/Sidebars/SidebarLeft';
// import AuthenticatedLayoutUpd from '@/Components/Layouts/AuthenticatedLayoutUpd';

export default function Authenticated({ children }) {
    // const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    // console.log("There", p);

    return (
        <>
            <Navigation />
            <Header/>
            <main>{children}</main>
        </>

    );
}
