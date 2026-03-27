import { Head } from "@inertiajs/react";
import React from "react";

const AppLayout = ({ title = "", children }) => {
    return (
        <>
            <Head title={title} />
            {children}
        </>
    );
};

export default AppLayout;
