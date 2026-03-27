import React from "react";
import { Link } from "@inertiajs/react";
import classNames from "classnames";

const PageLink = ({
    active,
    label,
    url,
    index,
    pageLinkTotal,
    preservingState,
}) => {
    // const className = classNames(
    //     [
    //         "mr-1 mb-1",
    //         "px-4 py-3",
    //         "border border-solid border-gray-300 rounded",
    //         "text-sm",
    //         "hover:bg-white",
    //         "focus:outline-none focus:border-indigo-700 focus:text-indigo-700",
    //     ],
    //     {
    //         "bg-white": active,
    //     }
    // );
    // return (
    //     <>
    //         {active ? (
    //             <span className="page__link link_active">{label}</span>
    //         ) : (
    //             <Link
    //                 className={active ? "page__link link_active" : "page__link"}
    //                 href={url}
    //             >
    //                 {label} {pageLinkTotal}
    //             </Link>
    //         )}
    //     </>
    // );

    if (index <= 0) {
        return preservingState ? (
            <Link
                preserveState
                preserveScroll
                className={
                    active
                        ? "page__link prev__link link_active"
                        : "page__link prev__link"
                }
                href={url}
            >
                <span className="icon-go-arrow-2"></span>
            </Link>
        ) : (
            <Link
                preserveScroll
                className={
                    active
                        ? "page__link prev__link link_active"
                        : "page__link prev__link"
                }
                href={url}
            >
                <span className="icon-go-arrow-2"></span>
            </Link>
        );
    } else if (index !== 0 && index !== pageLinkTotal - 1) {
        return (
            <>
                {active ? (
                    <span className="page__link link_active">{label}</span>
                ) : preservingState ? (
                    <Link
                        preserveScroll
                        preserveState
                        className={
                            active ? "page__link link_active" : "page__link"
                        }
                        href={url}
                    >
                        {label}
                    </Link>
                ) : (
                    <Link
                        preserveScroll
                        className={
                            active ? "page__link link_active" : "page__link"
                        }
                        href={url}
                    >
                        {label}
                    </Link>
                )}
            </>
        );
    } else {
        return preservingState ? (
            <Link
                preserveScroll
                preserveState
                className={
                    active
                        ? "page__link next__link link_active"
                        : "page__link next__link"
                }
                href={url}
            >
                <span className="icon-go-arrow-2"></span>
            </Link>
        ) : (
            <Link
                preserveScroll
                className={
                    active
                        ? "page__link next__link link_active"
                        : "page__link next__link"
                }
                href={url}
            >
                <span className="icon-go-arrow-2"></span>
            </Link>
        );
    }
};

// Previous, if on first page
// Next, if on last page
// and dots, if exists (...)
const PageInactive = ({ label, index, pageLinkTotal }) => {
    // const className = classNames(
    //     "mr-1 mb-1 px-4 py-3 text-sm border rounded border-solid border-gray-300 text-gray"
    // );

    // if(index === pageLinkTotal - 1) Next btn
    // Prev btn
    if (index === 0) {
        return (
            <div className={"prev__next__btn prev__link"}>
                <span className="icon-go-arrow-2"></span>
            </div>
        );
    } else if (index === pageLinkTotal - 1) {
        return (
            // Prev btn
            // if(index === pageLinkTotal - 1) Next btn
            <div className={"prev__next__btn next__link"}>
                <span className="icon-go-arrow-2"></span>
            </div>
        );
    } else {
        return <span className={"prev__next__btn dots"}>...</span>;
    }
};

export default ({ links = [], preservingState = false }) => {
    // dont render, if there's only 1 page (previous, 1, next)
    const pageLinkTotal = links.length;
    // let iterate = 0;
    if (links.length === 3) return null;
    return (
        <div className="d-flex">
            {links.map(({ active, label, url }, index) => {
                return url === null ? (
                    <PageInactive
                        key={label}
                        label={label}
                        index={index}
                        pageLinkTotal={pageLinkTotal}
                    />
                ) : (
                    <PageLink
                        key={label}
                        label={label}
                        active={active}
                        url={url}
                        index={index}
                        pageLinkTotal={pageLinkTotal}
                        preservingState={preservingState}
                    />
                );
            })}
        </div>
    );
};
