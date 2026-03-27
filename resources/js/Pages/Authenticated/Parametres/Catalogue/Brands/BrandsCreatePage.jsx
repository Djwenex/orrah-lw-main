// import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleCloseSubMenu, handleGoBack, scrollToTop } from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Ajouter une marque de produit";
const subTitle = "Ajouter une marque de produit";
const page = "brands";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdBrandsCreate = [
    {
        text: "Réglages",
    },
    {
        text: "Catalogue",
    },
    {
        "text" : "Marques",
        "link" : "parametres.catalogue.brands.index"
    },

    // The latest will be the title page text

];

const BrandsCreatePage = ({ auth }) => {
    const { errors } = usePage().props;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        scrollToTop();
        // console.log(errors)
    }, []);

    // const initial = {
    //     nom: '',
    //     nom_court: '',
    //     store_id: null,
    // };

    // const [devise, setDevise] = useState(initial);
    const { data, setData, post, processing, hasErrors } = useForm("");

    // const handleChange = (e) => {
        // const name = e.target.name;
        // const value = e.target.value;
        // const valueO = evt.target.type === "checkbox" ? evt.target.checked : evt.target.value;
        // setDevise({
        //     ...devise,
        //     [name]: value,
        // });

        // setDevises(devises => ({}));
        // console.log(name, value);
    // };

    const handleAddBrand = (e) => {
        e.preventDefault();
        post(route('parametres.catalogue.brands.store'));
        // console.log(data);
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddBrand}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card shadow-none">
                                    <div className="cust-card-header">
                                        {/* <h5>Ajouter un client</h5> */}
                                        <p
                                            style={{
                                                marginBottom: "0",
                                                fontWeight: "450",
                                            }}
                                        >
                                            Les champs marqués d'un
                                            ast&eacute;risque (
                                            <span className="__ast">*</span>)
                                            sont obligatoires.
                                        </p>
                                        {/* <hr /> */}
                                    </div>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-8 p-0-forced">
                                            {/* <div className="colg-lg-6"> */}

                                            {/* <div className="form-group">
                                                <label htmlFor="brand_img">
                                                    Image
                                                </label>
                                                <input
                                                    id="brand_img"
                                                    name="brand_img"
                                                    className={
                                                        errors.brand_img
                                                            ? "input-brand-sm form-control br-xs input-error"
                                                            : "input-brand-sm form-control br-xs"
                                                    }
                                                    type="file"
                                                    value={
                                                        data.brand_img || null
                                                    }
                                                    onChange={(e) =>
                                                        setData(
                                                            "brand_img",
                                                            e.target.value
                                                        )
                                                    }
                                                />
                                            </div> */}
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                            <div className="form-group">
                                                <label htmlFor="brand_nom">
                                                    Nom de marque{" "}
                                                    <span className="__ast">
                                                        *
                                                    </span>
                                                </label>

                                                <input
                                                    id="brand_nom"
                                                    name="brand_nom"
                                                    className={
                                                        errors.brand_nom
                                                            ? "input-brand-sm form-control br-xs input-error"
                                                            : "input-brand-sm form-control br-xs"
                                                    }
                                                    // className="input-brand-sm form-control br-xs"
                                                    type="text"
                                                    placeholder="Nom de la marque"
                                                    value={
                                                        data.brand_nom || null
                                                    }
                                                    onChange={(e) =>
                                                        setData(
                                                            "brand_nom",
                                                            e.target.value
                                                        )
                                                    }
                                                    // onChange={handleChange}
                                                />
                                                {errors.brand_nom && (
                                                    <span className="error-msg">
                                                        {errors.brand_nom}
                                                    </span>
                                                )}
                                            </div>
                                            </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                            <div className="form-group">
                                                <label htmlFor="brand_description">
                                                    Description
                                                </label>
                                                <textarea
                                                    id="brand_description"
                                                    name="brand_description"
                                                    className={
                                                        errors.brand_description
                                                            ? "input-brand-sm form-control br-xs input-error"
                                                            : "input-brand-sm form-control br-xs"
                                                    }
                                                    type="text"
                                                    placeholder="Description de la marque"

                                                    onChange={(e) =>
                                                        setData(
                                                            "brand_description",
                                                            e.target.value
                                                        )
                                                    }
                                                    value={
                                                        data.brand_description || null
                                                    }
                                                >

                                                </textarea>
                                                {errors.brand_description && (
                                                    <span className="error-msg">
                                                        {
                                                            errors.brand_description
                                                        }
                                                    </span>
                                                )}
                                            </div>
                                            </div>
                                            </div>

                                            {/* <div className="form-group">
                                                <label htmlFor="mesure_nom_court">
                                                    Entrep&ocirc;t
                                                </label>
                                                <select
                                                    required=""
                                                    className="custom-select input-brand-sm form-control br-xs"
                                                    id="birthday_month"
                                                    name="birthday_month"
                                                    style={{
                                                        // margin: "0 8px",
                                                    }}
                                                >
                                                    <option value="monthTxt">
                                                        Entrepot Delmas 31
                                                    </option>
                                                    <option value="monthTxt">
                                                        Entrepot Delmas 33
                                                    </option>
                                                </select>
                                                {errors.mesure_nom_court && (
                                                    <span className="error-msg">
                                                        {
                                                            errors.mesure_nom_court
                                                        }
                                                    </span>
                                                )}
                                            </div> */}
                                        </div>

                                        {/* </div> */}
                                    </div>
                                    <div className="cust-card-footer">
                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                className="btn btn-brand-xs btn-br-xs"
                                                type="submit"
                                                disabled={processing}
                                            >
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter la marque"}
                                            </button>
                                            <Link
                                                onClick={handleGoBack}
                                                className="btn btn-brand-xs btn-br-xs btn-xs-cancel"
                                                as="button"
                                            >
                                                Annuler
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </Container>
            </section>
        </>
    );
};

BrandsCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdBrandsCreate} />
    </SiteLayout>
);

export default BrandsCreatePage;
