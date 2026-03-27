import React, { useEffect } from "react";
import { useState } from "react";

const AlertWarning = ({warningAlertVisible = false, message = "", onHandleWarningAlertVisible}) => {
    // const [alertShown, setAlerrtShonw] = useState(false);
    useEffect(() => {
        // console.log("From alertMessage: ", messageAlertVisible);
        // visible && setAlerrtShonw(visible);
        // return () => {
        //     cleanup
        // };
    }, [warningAlertVisible]);



    return (
        <div
            className={
                warningAlertVisible
                    ? "alert__ctn __alert__visible"
                    : "alert__ctn"
            }
        >
            <div className="alert alert-warning d-flex flex-column justify-content-between align-items-start alrt__warning">
                {message}
                <button
                    className="close__alert__btn"
                    type="button"
                    onClick={onHandleWarningAlertVisible}
                >
                    x
                </button>
            </div>
        </div>
    );
};

export default AlertWarning;
