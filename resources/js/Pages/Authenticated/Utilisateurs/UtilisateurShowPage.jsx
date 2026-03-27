import "../../../../css/admin/posts/tables.css";
import Layout from "@/Layouts/Layout";
import AuthenticatedLayoutUpd from "@/Layouts/AuthenticatedLayoutUpd";

import { Head, Link } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";
import { useEffect, useState } from "react";

// const title = "Utilisateurs";
// const subTitle = "";
const page = "utilisateurs";

const UtilisateurShowPage = ({ auth, title, subTitle }) => {
    // const [] = useState({});

    const body = document.getElementsByTagName("body")[0];
    const menuItems = document.querySelectorAll(".navigation > li");
    useEffect(() => {
        menuItems.forEach((menuItem, index) => {
            menuItem.classList.contains("open") &&
                menuItem.classList.remove("open");
        });
        body.classList.remove("__navigation__active");

    });

    return (
        // <AuthenticatedLayoutUpd
        //     user={auth.user}
        //     title={title}
        //     subTitle={subTitle}
        //     page={page}
        // >
        <>
            <Head title={title} />

            <section className="main__info">
                <div className="container-fluid">
                    <div className="row ctn-br-rad body-before">
                        <div className="cust-card">
                            <div className="cust-card-header">
                                <div className="col-lg-12">
                                    <h4>Informations de compte</h4>
                                    <p style={{ marginBottom: "0" }}>
                                        Mettre &agrave; jour vos informations de profil et votre adresse mail
                                    </p>
                                    {/* <hr /> */}
                                </div>
                            </div>
                            <div className="cust-card-body">
                                <div className="col-lg-6">
                                    {/* <div className="colg-lg-6"> */}
                                    <form
                                    // onSubmit={handleUpdateProfile}
                                    >
                                        <div className="form-group">
                                            <label htmlFor="">
                                                NOM et Pr&eacute;nom
                                            </label>
                                            <input
                                                className="input-brand-sm form-control br-sm"
                                                type="text"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="">Email</label>
                                            <input
                                                className="input-brand-sm form-control br-sm"
                                                type="text"
                                            />
                                        </div>
                                        <Link
                                            className="btn btn-brand-sm br btn-outlined"
                                            as="button"
                                        >
                                            Enregistrer
                                        </Link>
                                    </form>
                                    {/* </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row ctn-br-rad body-before">
                        <div className="cust-card">
                            <div className="cust-card-header">
                                <div className="col-lg-12">
                                    <h4>Changer de mot de passe</h4>
                                    <p style={{ marginBottom: "0" }}>
                                        Mettre &agrave; jour vos informations
                                    </p>
                                    {/* <hr /> */}
                                </div>
                            </div>
                            <div className="cust-card-body">
                                <div className="col-lg-6">
                                    {/* <div className="colg-lg-6"> */}
                                    <form
                                    // onSubmit={handleUpdateProfile}
                                    >
                                        <div className="form-group">
                                            <label htmlFor="">
                                                NOM et Pr&eacute;nom
                                            </label>
                                            <input
                                                className="input-brand-sm form-control br-sm"
                                                type="text"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="">Email</label>
                                            <input
                                                className="input-brand-sm form-control br-sm"
                                                type="text"
                                            />
                                        </div>
                                        <Link
                                            className="btn btn-brand-sm br btn-outlined"
                                            as="button"
                                        >
                                            Enregistrer
                                        </Link>
                                    </form>
                                    {/* </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* </AuthenticatedLayoutUpd> */}
        </>
    );
};

UtilisateurShowPage.layout = (page) => (
    <SiteLayout>
        <NestedLayout children={page} />
    </SiteLayout>
);

export default UtilisateurShowPage;
