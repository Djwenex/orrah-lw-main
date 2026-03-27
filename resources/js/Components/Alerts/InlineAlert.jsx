import React from "react";

const InlineAlert = ({ icon, message, ...props }) => {
    return (
        <span {...props} className="error-msg">
            <span className={`icon-${icon}`}></span>
            {message}
        </span>
    );
};

export default InlineAlert;
