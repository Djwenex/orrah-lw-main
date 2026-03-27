import React, { useEffect } from "react";
import { useState } from "react";

const AlertSuccess = ({successAlertVisible = false, message = "", onHandleSuccessAlertVisible}) => {
    const [alertShown, setAlertShown] = useState(false);
    useEffect(() => {
        // console.log("From alertMessage: ", messageAlertVisible);
        successAlertVisible && setAlertShown(true);
        // return () => {
        //     cleanup
        // };
    }, [successAlertVisible]);



    return (
        <div
            className={
                successAlertVisible
                    ? "alert__ctn __alert__visible"
                    : "alert__ctn"
            }
        >
            <div className="alert alert-success d-flex justify-content-start align-items-start alrt__published">
            <span className={"icon-check"}></span>{" "}
                {message}
                <button
                    className="close__alert__btn"
                    type="button"
                    onClick={onHandleSuccessAlertVisible}
                >
                    <span className={"icon-x"}></span>
                </button>
            </div>
        </div>
    );
};

export default AlertSuccess;
