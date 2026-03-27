import React, { useEffect } from "react";
import { useState } from "react";

const AlertMessage = ({messageAlertVisible = false, message = "", onHandleMessageAlertVisible}) => {
    // const [alertShown, setAlerrtShonw] = useState(false);
    useEffect(() => {
        console.log("From alertMessage: ", messageAlertVisible);
        // visible && setAlerrtShonw(visible);
        // return () => {
        //     cleanup
        // };
    }, [messageAlertVisible]);

    return (
        <div
            className={
                messageAlertVisible
                    ? "alert__ctn __alert__visible"
                    : "alert__ctn"
            }
        >
            <div className="alert alert-info d-flex flex-column justify-content-between align-items-start alrt__info">
                {message}
                <button
                    className="close__alert__btn"
                    type="button"
                    onClick={onHandleMessageAlertVisible}
                >
                    x
                </button>
            </div>
        </div>
    );
};

export default AlertMessage;
