import "../../../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    capitalize,
    formatsDate,
    ordres,
    screenLoaderFadeOutAnimation,
    separateurs,
    showCurrencyPosition,
    showDateForReference,
    showReference,
} from "@/Helpers/Helpers";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import Container from "@/Components/Main/Container";
import { useLaravelReactI18n } from "laravel-react-i18n";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";
import NumerotationDialog from "@/Components/Dialogs/NumerotationDialog";
// import CustomPagination from "@/Components/Pagination/CustomPagination";
// import Pagination from "@/Components/Pagination/Pagination";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Numérotation des comptes";
const subTitle = "";
// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdNumerotationComptesIndex = [
    {
        text: "Réglages",
    },
    {
        text: "Comptes",
    },
];

const NumerotationComptesIndexPage = ({ auth }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const numerotationsComptes = usePage().props.numerotationsComptes;

    const [isOpen, setIsOpen] = useState(false);

    let [entityId, setEntityId] = useState("");
    let [entityName, setEntityName] = useState("");

    let [racine, setRacine] = useState("");
    let [formatDate, setFormatDate] = useState("");
    let [separator, setSeparator] = useState("");
    let [compteurValeur, setCompteurValeur] = useState("");
    let [compteurLength, setCompteurLength] = useState("");
    let [ordre, setOrdre] = useState("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        // console.log(separateurs);
        // console.log("Enum: ", separateurs.map((s, index) => `${s.value}`));
        // console.log("Enum: ", ordres.map((fD, index) => `${fD.label}`));
        // console.log("Enum: ", formatDate.map((fD, index) => `${fD.value}`));
        // let x = 50;
        // console.log(x.toString().padStart(5, "0"));
    }, []);

    const closeModal = (e) => {
        e.preventDefault();
        setIsOpen(false);
    };

    const handleShowNumerotationModal = (
        e,
        entityId,
        entityName,
        racine,
        separateur,
        format_date,
        compteur_longueur,
        compteur_valeur,
        ordre
    ) => {
        e.preventDefault();
        setEntityId(entityId.toString());
        setEntityName(entityName.toString());

        setRacine(racine);
        setFormatDate(format_date);
        setSeparator(separateur);
        setCompteurValeur(compteur_valeur);
        setCompteurLength(compteur_longueur);
        setOrdre(ordre);

        setIsOpen(true);
    };

    const options = {
        weekday: "long",
        year: "numeric",
        month: "short",
        day: "numeric",
    };

    return (
        <>
            <Head title={`${title} - ${auth.currentCompany.comp_nom}`} />

            {isOpen && (
                <NumerotationDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    entityId={entityId}
                    entityName={entityName}
                    racine={racine}
                    formatDate={formatDate}
                    separator={separator}
                    compteurValeur={compteurValeur}
                    compteurLength={compteurLength}
                    ordre={ordre}
                    onCloseModal={closeModal}
                />
            )}

            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none mb-0">
                            {/* <div className="cust-card-header p-sticky for-p-sticky-head">
                                <span className="rounded__design__left_head"></span>
                                <span className="rounded__design__right_head"></span>
                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher un inventaire"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn ms-auto">
                                    <Link
                                        href={route(
                                            "stocks.inventaires.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        Créer un inventaire
                                    </Link>
                                </div>
                            </div> */}

                            {numerotationsComptes.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive">
                                                {/* {showDateForReference("year-month-day")} */}
                                                <table className="table numerotation">
                                                    {/* <thead>
                                                        <tr>
                                                            <th>Titre</th>
                                                            <th>Entrepots</th>

                                                            <th>Date</th>
                                                            <th>Notes</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead> */}
                                                    <tbody>
                                                        {numerotationsComptes.map(
                                                            (
                                                                {
                                                                    id,
                                                                    racine,
                                                                    separateur,
                                                                    format_date,
                                                                    compteur_longueur,
                                                                    compteur_valeur,
                                                                    ordre,
                                                                    n_entite,
                                                                    n_module,
                                                                },
                                                                index
                                                            ) => {
                                                                return (
                                                                    <tr
                                                                        key={`${id}_${index}`}
                                                                    >
                                                                        <td>
                                                                            <h5>
                                                                                {capitalize(
                                                                                    t(
                                                                                        n_entite
                                                                                    )
                                                                                )}
                                                                            </h5>
                                                                        </td>
                                                                        <td>
                                                                            <span className="cust-badge">
                                                                                {t(
                                                                                    n_module
                                                                                )}
                                                                            </span>
                                                                        </td>
                                                                        <td>
                                                                            {/* <span className="cust-badge"> */}
                                                                            {/* {t(n_module)} */}
                                                                            {/* {`${'CL-0001-20231226'}`} */}
                                                                            {/* {`${racine}${separateur}${format_date}${compteur_valeur}`} */}
                                                                            {showReference(
                                                                                racine,
                                                                                separateur,
                                                                                format_date,
                                                                                compteur_longueur,
                                                                                compteur_valeur,
                                                                                ordre
                                                                            )}
                                                                            {/* {`${racine}${separateur}${format_date}`} */}
                                                                            {/* </span> */}
                                                                        </td>

                                                                        <td>
                                                                            <div className="btn__edit__ctn">
                                                                                <button
                                                                                    onClick={(
                                                                                        e
                                                                                    ) =>
                                                                                        handleShowNumerotationModal(
                                                                                            e,
                                                                                            id,
                                                                                            n_entite,
                                                                                            racine,
                                                                                            separateur,
                                                                                            format_date,
                                                                                            compteur_longueur,
                                                                                            compteur_valeur,
                                                                                            ordre
                                                                                        )
                                                                                    }
                                                                                    className="num__edit__btn float-right"
                                                                                >
                                                                                    <span className="icon-tags_icon"></span>
                                                                                </button>
                                                                            </div>
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            }
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                    {/* {links.length > 3 && (
                                        <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                            <div className="col-lg-12 p-0-forced d-flex justify-content-start">
                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )} */}
                                </>
                            )}

                            {numerotationsComptes.length === 0 && (
                                <div className="cust-card-body cust-shadow cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>
                                            Pas encore de numerotation de
                                            comptes configurés.
                                        </h5>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

NumerotationComptesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdNumerotationComptesIndex}
        />
    </SiteLayout>
);

export default NumerotationComptesIndexPage;
