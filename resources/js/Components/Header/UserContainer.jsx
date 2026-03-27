import React from "react";

const UserContainer = () => {
    return (
        <>
            <div className="user">
                <h3 className="user__nom">{user.name}</h3>
                <span className="user__niveau">Admin</span>
            </div>
            <div
                // className="user__ctn__img __opened"
                className={
                    openUserMenu ? "user__ctn__img __opened" : "user__ctn__img"
                }
                onClick={handleShowUserMenu}
            >
                {/* {{-- < span className="user__ctn__img-nb_notif">5</span> --}} */}
                <img className="user__img" src="#" />

                <Suspense fallback={"Loading"}>
                    {openUserMenu && (
                        <SubMenuUserContainer openUserMenu={openUserMenu}>
                            <li>
                                <Link
                                    href={route("utilisateurs.show", user.id)}
                                >
                                    Mon profil
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className=""
                                    as="button"
                                    href={route("logout")}
                                    method="post"
                                >
                                    Se d&eacute;connecter
                                </Link>
                            </li>
                        </SubMenuUserContainer>
                    )}
                </Suspense>
                {/* <Suspense fallback={"Loading"}>
                                {openUserMenu && (
                                    <SubMenuUserContainer userId={user.id} />
                                )}
                            </Suspense> */}
                {/* <ul className="user__sub__menu">
                                <li><Link href={route("utilisateurs.show", user.id)}>Mon profil</Link></li>
                                <li>
                                    <Link
                                        className=""
                                        as="button"
                                        href={route('logout')}
                                        method="post"
                                    >
                                        Se d&eacute;connecter
                                    </Link>
                                </li>
                            </ul> */}
            </div>
        </>
    );
};

export default UserContainer;
