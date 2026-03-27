import React, { useEffect } from "react";
import { useState } from "react";

const AlertError = ({errorAlertVisible = false, message = "", count = 0, onHandleErrorAlertVisible}) => {
    // const [alertShown, setAlerrtShonw] = useState(false);
    useEffect(() => {
        // console.log("From alertMessage: ", messageAlertVisible);
        // visible && setAlerrtShonw(visible);
        // return () => {
        //     cleanup
        // };
    }, [errorAlertVisible]);

    return (
        <div
            className={
                errorAlertVisible
                    ? "alert__ctn __alert__visible"
                    : "alert__ctn"
            }
        >
            <div className="alert alert-danger d-flex justify-content-start align-items-start alrt__unpublished">
                <span className={"icon-alert-triangle"}></span>{" "}
                <p>
                    {message}
                </p>
                <button
                    className="close__alert__btn"
                    type="button"
                    onClick={onHandleErrorAlertVisible}
                >
                    x
                </button>
            </div>
        </div>
    );
};

export default AlertError;
