import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useRef,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import AppLayout from "@/Layouts/AppLayout";

import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack, capitalize } from "@/Helpers/Helpers";
import Select from "react-select";
import QuantiteObjet from "@/Components/Quantite/QuantiteObjet";
import Container from "@/Components/Main/Container";

const title = "Ajouter un achat";
const subTitle = "Ajouter un achat";
const page = "fournisseurs";

const breadcrumdAchatsCreate = [
    {
        text: "Achats",
        link: "achats.index",
    },
];

const AchatsCreatePage = ({ auth }) => {
    const selectFournisseursInputRef = useRef();
    const selectInputRef = useRef();
    // const { auth } = usePage().props;



    const company = usePage().props.company;
    const dataFournisseurs = usePage().props.dataFournisseurs;
    const devises = usePage().props.devises;
    const dataArticles = usePage().props.articles;
    // const { dataFournisseurs, devises } = usePage().props;

    // const [fournisseurs, setFournisseurs] = useState([]);
    const [fournisseurs, setFournisseurs] = useState(
        dataFournisseurs.map(({id, compte_professionnel, compte_nom, compte_prenom}, index) => ({
            index,
            id,
            value: id,
            label: compte_professionnel ? compte_nom : `${compte_nom} ${compte_prenom}`,
        }))
    );
    const [articles, setArticles] = useState(
        dataArticles.map((item, index) => ({
            index,
            id: item.id,
            value: item.id,
            label: `${item.item_designation} ${item.item_sku ? "- "+item.item_sku : ""}`,
            designation: item.item_designation,
            type: item.item_type,
            sku: item.item_sku,
            prix_achat: item.item_prix_achat,
            prix_vente: item.item_prix_vente,
        }))
    );
    const [achatProduits, setAchatProduits] = useState([]);
    // const { dataDevises } = devises;

    console.log("Comp from ach", company);
    // console.log(dataFournisseurs);

    const onClear = () => {
        selectInputRef.current.select.clearValue();
    };

    const options = [
        { value: "chocolate", label: "Chocolate" },
        { value: "strawberry", label: "Strawberry" },
        { value: "vanilla", label: "Vanilla" },
    ];

    const { data, setData, post, processing, hasErrors } = useForm("");

    const [qteProduit, setQteProduit] = useState([1]);
    const [grandSousTotal, setGrandSousTotal] = useState(0);

    useEffect(() => {
        screenLoaderFadeOutAnimation();



        // setProduits(
        //     devises.map((d, index) => ({
        //         index,
        //         id: d.id,
        //         value: d.id,
        //         label: d.cur_nom,
        //     }))
        // );
        // console.log(
        //     auth.user
        //         .get_default_company_relation[0]
        //         .get_currency_relation
        //         .cur_abbreviation
        // );

        // console.log(auth.user.get_default_company_relation[0].get_currency_relation.cur_nom);

    }, []);

    // useEffect(() => {
    // }, [achatProduits]);

    const handlAddAchat = (e) => {
        e.preventDefault();
        // alert("Form submitted");
        post("achats.store", data);
    };

    const handleChangeQteProduit = (index, newQte) => {
        // e.preventDefault();
        // const id = e.target.id;
        // setQteProduit(qteProduit => {
        //     value
        // });
        // console.log("From handleChangeQteProduit", index, newQte);

        const newAchats = [...achatProduits];
        newAchats[index].qte = Number(newQte === 0 ? 1 : newQte);
        // newAchats[id].qte = e.target.value;
        setAchatProduits(newAchats);
    };

    const handleIncrementQteProduit = (index, newQte) => {
        const newAchats = [...achatProduits];
        newAchats[index].qte = Number(newQte + 1);
        setAchatProduits(newAchats);
    };

    const handleDecrementQteProduit = (index, newQte) => {
        const newAchats = [...achatProduits];
        newAchats[index].qte = Number(newQte - 1);
        setAchatProduits(newAchats);
    };

    const handleChangeSelectArticles = (e) => {
        // console.log(e);
        let newAdded = {
            label: e.label,
            designation: e.designation,
            id: e.id,
            sku: e.sku,
            type: capitalize(e.type),
            value: e.value,
            qte: Number(1),
            prixUnitaire: parseFloat(e.prix_achat),
        };

        // console.log(newAdded);

        const newAchats = [...achatProduits];
        // newAdded.id
        // newAchats.filter((ac, index));
        newAchats.push(newAdded);
        setAchatProduits(newAchats);

        // Now need to empty the select input,
        // or clear to be more precise

        // setTimeout(() => {
        // onClear();
        // }, 500);


        // To increment

        // if (achatProduits.length <= 0) {
        //     newAchats.push(newAdded);
        // } else {
        //     if (newAchats.filter(ac => { if (ac.id === newAdded.id) ac.qte = ac.qte + 1 })) return;
        //     else {
        //         newAchats.push(newAdded);

        //     }
        // }
    };

    const handleRetirerProduit = (index, id) => {
        // e.preventDefault();
        // console.log("ID from handleDelete: ", id);
        const newAchats = [...achatProduits];

        newAchats.splice(index, 1);
        // achatProduits.filter(ac => ac.id !== Number(id));

        setAchatProduits(newAchats);
    }

    const fourniss = [
        {
            id: 1,
            label: "Farmatrix S.A.",
            value: 1,
        },
        {
            id: 2,
            label: "D&B Pharma",
            value: 2,
        },
    ];

    // let grandSousTotal = 0;

    useEffect(() => {
        // console.log("From achatProduits ", achatProduits);
        let test = achatProduits.map(ac => ac.qte * ac.prixUnitaire);
        // achatProduits.
        // setGrandSousTotal(test.filter(t => t++));
        // console.log("From sum: ", grandSousTotal.toString());
        setGrandSousTotal(Number(test.length));
        // console.log("From sum: ", grandSousTotal);
    }, [achatProduits, grandSousTotal]);

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form
                            onSubmit={handlAddAchat}
                            onKeyPress={(e) => {
                                e.key === "Enter" && e.preventDefault();
                            }}
                        >
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card shadow-none">
                                    <div className="cust-card">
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
                                                <span className="__ast">*</span>
                                                ) sont obligatoires.
                                            </p>
                                            {/* <hr /> */}
                                        </div>
                                        <div className="cust-card-body d-flex">
                                            <div className="col-md-12 p-0-forced">
                                                {/* <div className="colg-lg-6"> */}
                                                <div className="form-row d-flex">
                                                    <div className="col-lg-5 col-md-5 col-sm-5 p-0 pe-10px">
                                                        <div className="form-group">
                                                            <label
                                                                onClick={() =>
                                                                    selectFournisseursInputRef.current.focus()
                                                                }
                                                                htmlFor="fournisseurs"
                                                            >
                                                                Fournisseur{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="fournisseurs"
                                                                name="fournisseurs"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                ref={
                                                                    selectFournisseursInputRef
                                                                }
                                                                options={
                                                                    fournisseurs
                                                                }
                                                                // isClearable
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
                                                            le fournisseur"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Fournisseur
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                        <Link
                                                                            href={route(
                                                                                "contacts.fournisseurs.create"
                                                                            )}
                                                                        >
                                                                            Ajouter
                                                                        </Link>
                                                                    </>
                                                                )}
                                                                // onChange={
                                                                //     handleChangeSelectProduits
                                                                // }
                                                                // isMulti={true}
                                                                onSelectResetsInput={
                                                                    true
                                                                }
                                                            />
                                                            {/* {errors.categorie_parente && (
                                                            <span className="error-msg">
                                                                {errors.categorie_parente}
                                                            </span>
                                                        )} */}
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-7 col-md-7 col-sm-7 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="categorie_parente">
                                                                Rechercher
                                                                un article &agrave;
                                                                ajouter{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            {/* <select
                                                            className="custom-select input-brand-sm form-control br-xs"
                                                            id="categorie_parente"
                                                            name="categorie_parente"
                                                        >
                                                            <option value="1">
                                                                Alacta Plus
                                                                1500g
                                                            </option>
                                                            <option value="1">
                                                                Alacta Plus 800g
                                                            </option>
                                                        </select> */}
                                                            <Select
                                                                // classNames={{
                                                                //     control: (state) =>
                                                                //       state.isFocused ? 'border-red-600' : 'border-grey-300',
                                                                //     }
                                                                // }

                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                ref={
                                                                    selectInputRef
                                                                }
                                                                options={
                                                                    articles
                                                                }
                                                                // isClearable
                                                                isSearchable
                                                                placeholder="Rechercher un article à ajouter la liste d'achat"
                                                                name="devises"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() =>
                                                                    "Produit non trouvé"
                                                                }
                                                                onChange={
                                                                    handleChangeSelectArticles
                                                                }
                                                                // getOptionValue={(option) => `${option['label']}`}
                                                                // isMulti={true}
                                                                // defaultValue={
                                                                //     "Rechercher produits a ajouter a la liste"
                                                                // }
                                                                onSelectResetsInput={
                                                                    true
                                                                }
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="cust-card">
                                        <div className="cust-card-body">
                                            <div className="col-lg-12 p-0-forced">
                                                <div className="table-responsive">
                                                    <table className="table">
                                                        <thead>
                                                            <tr>
                                                                <th>Produit</th>
                                                                <th>Type</th>
                                                                <th>SKU</th>
                                                                <th className="text-right">
                                                                    Prix unité
                                                                </th>
                                                                <th>
                                                                    Quantité
                                                                </th>
                                                                <th className="text-right">
                                                                    Sous-total
                                                                </th>
                                                                <th></th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {/* <tr>
                                                            <td className="name__pic__col">
                                                                <span
                                                                    href="#"
                                                                    className="name__ctn align-items-center"
                                                                >
                                                                    <span className="img__ctn">
                                                                    </span>
                                                                    <span className="text__ctn">
                                                                        <h5>
                                                                            Alacta
                                                                            Plus
                                                                            1500
                                                                            g{" "}
                                                                            <span
                                                                                className="badge"
                                                                                style={{
                                                                                    marginLeft:
                                                                                        "7px",
                                                                                }}
                                                                            >
                                                                                1500
                                                                                g
                                                                            </span>
                                                                        </h5>
                                                                    </span>
                                                                </span>
                                                            </td>
                                                            <td>7000.00</td>
                                                            <td>
                                                                <div className="input-group d-flex">
                                                                    <div className="input-group-prepend d-flex">
                                                                        <button type="button">
                                                                            -
                                                                        </button>
                                                                    </div>
                                                                    <input
                                                                        name="qte_produit_unitaire"
                                                                        style={{
                                                                            width: "60px",
                                                                            textAlign:
                                                                                "center",
                                                                        }}
                                                                        className="input-brand-sm form-control"
                                                                        type="text"
                                                                        placeholder="1"
                                                                        value={
                                                                            qteProduit[0]
                                                                        }
                                                                        onChange={
                                                                            handleQteProduitChange
                                                                        }
                                                                    />
                                                                    <div className="input-group-prepend d-flex">
                                                                        <button type="button">
                                                                            +
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td>7000.00</td>
                                                            <td className="">
                                                                <button
                                                                    type="button"
                                                                    className="d-flex align-items-center justify-content-center"
                                                                    style={{
                                                                        width: "30px",
                                                                        height: "30px",
                                                                        margin: "0",
                                                                        float: "right",
                                                                    }}
                                                                >
                                                                    <span
                                                                        style={{
                                                                            fontWeight:
                                                                                "bolder",
                                                                        }}
                                                                        className="icon-minus"
                                                                    ></span>
                                                                </button>
                                                            </td>
                                                        </tr> */}

                                                            {achatProduits.length >
                                                                0 &&
                                                                achatProduits.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            label,
                                                                            designation,
                                                                            type,
                                                                            prixUnitaire,
                                                                            qte,
                                                                            value,
                                                                            sku
                                                                         },
                                                                        index
                                                                    ) => (
                                                                        <tr
                                                                            key={
                                                                                index
                                                                            }
                                                                        >
                                                                            <td className="name__pic__col">
                                                                                <span
                                                                                    href="#"
                                                                                    className="name__ctn align-items-center"
                                                                                >
                                                                                    <span className="img__ctn"></span>
                                                                                    <span className="text__ctn">
                                                                                        <h5>
                                                                                            {
                                                                                                designation
                                                                                            }{" "}
                                                                                        </h5>
                                                                                    </span>
                                                                                </span>
                                                                            </td>
                                                                            <td className="">
                                                                                <div className="cust-badge">
                                                                                    {
                                                                                        type
                                                                                    }
                                                                                </div>
                                                                            </td>
                                                                            <td className="">
                                                                                {/* <div className="cust-badge"> */}
                                                                                    {
                                                                                        sku
                                                                                    }
                                                                                {/* </div> */}
                                                                            </td>
                                                                            <td className="text-right">
                                                                                {parseFloat(
                                                                                    prixUnitaire
                                                                                )}
                                                                            </td>
                                                                            <td className="qte__col">
                                                                                <QuantiteObjet
                                                                                    index={
                                                                                        index
                                                                                    }
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    qte={
                                                                                        qte
                                                                                    }
                                                                                    // onHandleChangeQteProduit={handleChangeQteProduit}
                                                                                    onHandleChangeQteProduit={(
                                                                                        index,
                                                                                        newQte
                                                                                    ) =>
                                                                                        handleChangeQteProduit(
                                                                                            index,
                                                                                            newQte
                                                                                        )
                                                                                    }
                                                                                    onIncrementQteProduit={(
                                                                                        index,
                                                                                        newQte
                                                                                    ) =>
                                                                                        handleIncrementQteProduit(
                                                                                            index,
                                                                                            newQte
                                                                                        )
                                                                                    }
                                                                                    onDecrementQteProduit={(
                                                                                        index,
                                                                                        newQte
                                                                                    ) =>
                                                                                        handleDecrementQteProduit(
                                                                                            index,
                                                                                            newQte
                                                                                        )
                                                                                    }
                                                                                />
                                                                            </td>
                                                                            <td className="text-right">
                                                                                {prixUnitaire *
                                                                                    qte}
                                                                            </td>
                                                                            <td className="">
                                                                                <button
                                                                                    onClick={() =>
                                                                                        handleRetirerProduit(
                                                                                            index,
                                                                                            id
                                                                                        )
                                                                                    }
                                                                                    type="button"
                                                                                    className="d-flex align-items-center justify-content-center btn__delete_row"
                                                                                    style={{
                                                                                        width: "40px",
                                                                                        height: "40px",
                                                                                        margin: "0",
                                                                                        float: "right",
                                                                                    }}
                                                                                >
                                                                                    <span
                                                                                        style={{
                                                                                            fontWeight:
                                                                                                "bolder",
                                                                                        }}
                                                                                        className="icon-minus"
                                                                                    ></span>
                                                                                </button>
                                                                            </td>
                                                                        </tr>
                                                                    )
                                                                )}
                                                            {achatProduits.length ===
                                                                0 && (
                                                                <tr>
                                                                    <td
                                                                        className="text-left-forced"
                                                                        colSpan={
                                                                            5
                                                                        }
                                                                    >
                                                                        <p>
                                                                            <strong>
                                                                                {" "}
                                                                                Ajouter
                                                                                un
                                                                                produit
                                                                                à
                                                                                la
                                                                                liste
                                                                                pour
                                                                                effectuer
                                                                                un
                                                                                achat.{" "}
                                                                            </strong>
                                                                        </p>
                                                                    </td>
                                                                </tr>
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="cust-card-footer d-flex justify-content-end">
                                            <div className="col-md-4 p-0-forced text-align-right">
                                                <div className="table-responsive">
                                                    <table className="table sum">
                                                        <tbody>
                                                            <tr>
                                                                <td
                                                                    className="text-right c-f-w-600"
                                                                    style={{
                                                                        borderTop:
                                                                            "none",
                                                                        fontWeight:
                                                                            "700",
                                                                        textAlign:
                                                                            "right",
                                                                    }}
                                                                >
                                                                    Sous-total:{" "}
                                                                </td>
                                                                <td
                                                                    style={{
                                                                        borderTop:
                                                                            "none",
                                                                    }}
                                                                >
                                                                    {
                                                                        grandSousTotal
                                                                    }
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td
                                                                    className="text-right c-f-w-600"
                                                                    style={{
                                                                        borderTop:
                                                                            "none",
                                                                        fontWeight:
                                                                            "700",
                                                                        textAlign:
                                                                            "right",
                                                                    }}
                                                                >
                                                                    Taxe:{" "}
                                                                </td>
                                                                <td
                                                                    style={{
                                                                        borderTop:
                                                                            "none",
                                                                    }}
                                                                >
                                                                    0.00
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td
                                                                    style={{
                                                                        fontWeight:
                                                                            "700",
                                                                        textAlign:
                                                                            "right",
                                                                    }}
                                                                    className="text-right c-f-w-600"
                                                                >
                                                                    Discompte:{" "}
                                                                </td>
                                                                <td>0.00</td>
                                                            </tr>
                                                            <tr>
                                                                <td
                                                                    style={{
                                                                        fontWeight:
                                                                            "700",
                                                                        textAlign:
                                                                            "right",
                                                                    }}
                                                                    className="text-right c-f-w-600"
                                                                >
                                                                    Frais de
                                                                    livraison:{" "}
                                                                </td>
                                                                <td>0.00</td>
                                                            </tr>
                                                            <tr>
                                                                <td
                                                                    style={{
                                                                        fontWeight:
                                                                            "700",
                                                                        textAlign:
                                                                            "right",
                                                                    }}
                                                                    className="text-right c-f-w-600"
                                                                >
                                                                    Grand total:{" "}
                                                                </td>
                                                                <td
                                                                    style={{
                                                                        fontWeight:
                                                                            "700",
                                                                    }}
                                                                >
                                                                    <span className="cust-badge c-fw-700">
                                                                        0.00{" "}
                                                                        {
                                                                            auth
                                                                                .defaultCompanyCurrency
                                                                                .cur_abbreviation
                                                                        }
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="cust-card">
                                        <div className="cust-card-body d-flex">
                                            <div className="col-md-12 p-0-forced">
                                                {/* <div className="colg-lg-6"> */}

                                                <div className="form-row d-flex">
                                                    <div className="col-md-4 p-0 pe-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="categorie_parente">
                                                                Taxe{" "}
                                                            </label>
                                                            <div className="input-group d-flex">
                                                                <input
                                                                    className="input-brand-sm form-control br-xs"
                                                                    type="text"
                                                                    placeholder="0.00"
                                                                />
                                                                <div className="input-group-prepend">
                                                                    <span
                                                                        // disabled
                                                                        className="input-brand-sm br-xs"
                                                                        id="categorie_parente"
                                                                        name="categorie_parente"
                                                                    >
                                                                        %
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4 p-0 pe-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="categorie_parente">
                                                                Discompte{" "}
                                                            </label>
                                                            <div className="input-group d-flex">
                                                                <input
                                                                    className="input-brand-sm form-control br-xs"
                                                                    type="text"
                                                                    placeholder="0.00"
                                                                />
                                                                <div className="input-group-prepend">
                                                                    <span
                                                                        // disabled
                                                                        className="input-brand-sm br-xs"
                                                                        id="categorie_parente"
                                                                        name="categorie_parente"
                                                                    >
                                                                        %
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="categorie_parente">
                                                                Frais de
                                                                livraison{" "}
                                                            </label>
                                                            <div className="input-group d-flex">
                                                                <input
                                                                    className="input-brand-sm form-control br-xs"
                                                                    type="text"
                                                                    placeholder="0.00"
                                                                />
                                                                <div className="input-group-prepend">
                                                                    <span
                                                                        // disabled
                                                                        className="input-brand-sm br-xs"
                                                                        id="categorie_parente"
                                                                        name="categorie_parente"
                                                                    >
                                                                        {
                                                                            auth
                                                                                .defaultCompanyCurrency
                                                                                .cur_abbreviation
                                                                        }
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-4 p-0 pe-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="categorie_parente">
                                                                Statut{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <select
                                                                className="custom-select input-brand-sm form-control br-xs"
                                                                id="categorie_parente"
                                                                name="categorie_parente"
                                                                style={
                                                                    {
                                                                        // margin: "0 8px",
                                                                    }
                                                                }
                                                            >
                                                                <option value="1">
                                                                    Commandé
                                                                </option>
                                                                <option value="null">
                                                                    En attente
                                                                </option>
                                                                <option value="null">
                                                                    Recu
                                                                </option>
                                                            </select>
                                                            {/* {errors.categorie_parente && (
                                                            <span className="error-msg">
                                                                {errors.categorie_parente}
                                                            </span>
                                                        )} */}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="cust-card-footer p-sticky for-p-sticky inner">
                                        <span className="rounded__design__left"></span>
                                        <span className="rounded__design__right"></span>

                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                disabled={processing}
                                                type="submit"
                                                className="btn btn-brand-xs btn-br-xs"
                                            >
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter achat"}
                                            </button>
                                            <Link
                                                onClick={handleGoBack}
                                                className="btn btn-brand-xs btn-br-xs btn-xs-cancel-bordered ms-7px"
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

AchatsCreatePage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdAchatsCreate}
        />
    </AppLayout>
);

export default AchatsCreatePage;
