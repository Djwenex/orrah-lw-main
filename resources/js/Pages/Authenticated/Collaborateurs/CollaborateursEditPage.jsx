// import "../../../../css/admin/posts/tables.css";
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
import Container from "@/Components/Main/Container";

import Select from "react-select";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack, scrollToTop } from "@/Helpers/Helpers";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Modifier un officier";
// const subTitle = "Ajouter un utilisateur";
// const page = "utilisateurs";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdUtilisateursCreate = [
    {
        text: "Officiers",
        link: "collaborateurs.index",
    },
    // The latest will be the title page text
];

const CollaborateursEditPage = ({ auth, company_settings }) => {
    const { errors } = usePage().props;
    const user = usePage().props.collaborateur;
    const dataRoles = usePage().props.roles;
    const nomCollaborateurRef = useRef();

    const dataTimezones = usePage().props.timezones;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        nomCollaborateurRef.current.focus();
        scrollToTop();
    }, []);

    const [timezones, setTimezones] = useState(
        dataTimezones.map((t) => ({
            id: t.id,
            value: t.id,
            label: `${t.name} (${t.offset})`,
            tz_default: t.tz_default,
        }))
    );

    const [userStatus, setUserStatus] = useState(Boolean(user.user_statut));
    const [changeUserPassword, setChangeUserPassword] = useState(false);

    const [roles, setRoles] = useState(
        dataRoles.map(({ id, role_designation }, index) => ({
            index,
            id,
            value: id,
            label: role_designation,
        }))
    );

    const civilites = [
        {
            id: "m",
            value: "m",
            label: "M",
        },
        {
            id: "mme",
            value: "f",
            label: "Mme",
        },
    ];

    const initialData = {
        id: user.id,
        user_genre: civilites.filter((civ) => civ.value === user.user_genre)[0]
            .value,
        user_nom: user.user_nom,
        user_prenom: user.user_prenom,
        username: user.username,
        email: user.email,
        role_id: roles.filter(
            (r) => r.value === user.get_roles_relation[0].id
        )[0].id,
        timezone_id: timezones.filter((t) =>
            user.get_preferences_relation?.get_timezone_relation
                ? t.value ===
                  user.get_preferences_relation.get_timezone_relation?.id
                : t.tz_default === 1
        )[0].id,
        user_statut: userStatus,
        user_change_password: changeUserPassword,
        password: "",
    };

    const [isParentCategorieShown, setIsParentCategorieShown] = useState(false);
    const { data, setData, put, processing, hasErrors, isDirty } =
        useForm(initialData);

    const handlUpdateUtilisateur = (e) => {
        e.preventDefault();
        put(route("collaborateurs.update"), {
            preserveScroll: true,
        });
        console.log(data);
    };

    useEffect(() => {
        setData("user_change_password", changeUserPassword);
    }, [changeUserPassword]);

    const handleChangeUserPassChange = (e) => {
        setChangeUserPassword((changeUserPassword) => !changeUserPassword);
    };

    return (
        <>
            <Head
                title={`Modifier l'officier ${user.user_nom} ${user.user_prenom}`}
            />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handlUpdateUtilisateur}>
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
                                    </div>
                                    <div className="cust-card-body cust-shadow d-flex">
                                        <div className="col-md-8 col-sm-12 p-0 pe-10px-forced">
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="user_genre">
                                                            Civilité{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="user_genre"
                                                            name="user_genre"
                                                            className="custom-select-container"
                                                            classNamePrefix="custom-select"
                                                            classNames={{
                                                                control: (
                                                                    state
                                                                ) => {
                                                                    state.isFocused
                                                                        ? "is__focused"
                                                                        : "";
                                                                },
                                                            }}
                                                            // ref={selectFournisseursInputRef}
                                                            options={civilites}
                                                            defaultValue={civilites.filter(
                                                                (c) =>
                                                                    c.value ===
                                                                    user.user_genre
                                                            )}
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="--"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Civilité
                                                                        non
                                                                        trouvée.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "user_genre",
                                                                    e.value
                                                                )
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="user_nom">
                                                            Nom{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            ref={
                                                                nomCollaborateurRef
                                                            }
                                                            id="user_nom"
                                                            name="user_nom"
                                                            className={
                                                                errors.user_nom
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Nom"
                                                            value={
                                                                data.user_nom ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "user_nom",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.user_nom && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.user_nom
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="user_prenom">
                                                            Pr&eacute;nom{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="user_prenom"
                                                            name="user_prenom"
                                                            className={
                                                                errors.user_prenom
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            // placeholder={
                                                            //     "Le prénom du compte " +
                                                            //     capitalize(
                                                            //         data.compte_type
                                                            //     )
                                                            // }
                                                            value={
                                                                data.user_prenom ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "user_prenom",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.user_prenom && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.user_prenom
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="username">
                                                            Pseudo{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="username"
                                                            name="username"
                                                            className={
                                                                errors.username
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Nom"
                                                            value={
                                                                data.username ||
                                                                null
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "username",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.username && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.username
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="col-md-6 col-sm-6 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="email">
                                                            Mail{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="email"
                                                            name="email"
                                                            className={
                                                                errors.email
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="email"
                                                            // placeholder={
                                                            //     "Le prénom du compte " +
                                                            //     capitalize(
                                                            //         data.compte_type
                                                            //     )
                                                            // }
                                                            value={data.email}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "email",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.email && (
                                                            <span className="error-msg">
                                                                {errors.email}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <hr />

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="user_change_password"
                                                        name="user_change_password"
                                                        type="checkbox"
                                                        checked={
                                                            data.user_change_password
                                                        }
                                                        onChange={
                                                            handleChangeUserPassChange
                                                        }
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="user_change_password"
                                                >
                                                    Changer mot de passe
                                                </label>
                                            </div>
                                            <hr />

                                            {changeUserPassword && (
                                                <>
                                                    <div className="form-row d-flex">
                                                        <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                            {/* <div className="col-lg-6 p-0-forced"> */}
                                                            <div className="form-group">
                                                                <label htmlFor="password">
                                                                    Mot de passe{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </label>
                                                                <input
                                                                    // ref={
                                                                    //     nomCollaborateurRef
                                                                    // }
                                                                    id="password"
                                                                    name="password"
                                                                    className={
                                                                        errors.password
                                                                            ? "input-brand-sm form-control br-xs input-error"
                                                                            : "input-brand-sm form-control br-xs"
                                                                    }
                                                                    // className="input-brand-sm form-control br-xs"
                                                                    type="password"
                                                                    placeholder="Mot de passe"
                                                                    value={
                                                                        data.password ||
                                                                        null
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "password",
                                                                            e
                                                                                .target
                                                                                .value
                                                                        )
                                                                    }
                                                                    // onChange={handleChange}
                                                                />
                                                                {errors.password && (
                                                                    <span className="error-msg">
                                                                        {
                                                                            errors.password
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="form-row d-flex">
                                                        <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                            {/* <div className="col-lg-6 p-0-forced"> */}
                                                            <div className="form-group">
                                                                <label htmlFor="password_confirmation">
                                                                    Confirmer
                                                                    mot de passe{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </label>
                                                                <input
                                                                    id="password_confirmation"
                                                                    name="password_confirmation"
                                                                    className={
                                                                        errors.password_confirmation
                                                                            ? "input-brand-sm form-control br-xs input-error"
                                                                            : "input-brand-sm form-control br-xs"
                                                                    }
                                                                    // className="input-brand-sm form-control br-xs"
                                                                    type="password"
                                                                    placeholder="Confirmer mot de passe"
                                                                    value={
                                                                        data.password_confirmation ||
                                                                        null
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "password_confirmation",
                                                                            e
                                                                                .target
                                                                                .value
                                                                        )
                                                                    }
                                                                    // onChange={handleChange}
                                                                />
                                                                {errors.password_confirmation && (
                                                                    <span className="error-msg">
                                                                        {
                                                                            errors.password_confirmation
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <hr />
                                                </>
                                            )}

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                    <div className="form-group">
                                                        <label htmlFor="role_id">
                                                            Role{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="role_id"
                                                            name="role_id"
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
                                                            // ref={selectFournisseursInputRef}
                                                            options={roles}
                                                            defaultValue={roles.filter(
                                                                (role) =>
                                                                    role.value ===
                                                                    user
                                                                        .get_roles_relation[0]
                                                                        ?.id
                                                            )}
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="--"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Role non
                                                                        trouvé.{" "}
                                                                        <Link
                                                                            preserveScroll
                                                                            href={route(
                                                                                "collaborateurs.roles.create"
                                                                            )}
                                                                        >
                                                                            Ajouter
                                                                        </Link>
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "role_id",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <hr />

                                            <div className="form-row d-flex">
                                                <div
                                                    className={
                                                        "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                    }
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="timezone_id">
                                                            Fuseau horaire{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="timezone_id"
                                                            name="timezone_id"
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
                                                            // ref={selectFournisseursInputRef}
                                                            options={timezones}
                                                            defaultValue={timezones.filter(
                                                                (t) =>
                                                                    user
                                                                        .get_preferences_relation
                                                                        ?.get_timezone_relation
                                                                        ? t.value ===
                                                                          user
                                                                              .get_preferences_relation
                                                                              .get_timezone_relation
                                                                              ?.id
                                                                        : t.tz_default ===
                                                                          1
                                                            )}
                                                            // defaultValue={
                                                            //     timezones.filter(t => company_settings.get_timezone_relation ? t.value === company_settings.get_timezone_relation?.id : t.tz_default === 1)
                                                            // }
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="Fuseau horaire"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Timezone
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "timezone_id",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />

                                                        {errors.timezone_id && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.timezone_id
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="user_statut"
                                                        name="user_statut"
                                                        type="checkbox"
                                                        checked={
                                                            data.user_statut
                                                        }
                                                        onChange={(e) => {
                                                            // console.log(e.target.checked);
                                                            setData(
                                                                "user_statut",
                                                                !data.user_statut
                                                            );
                                                        }}
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="user_statut"
                                                >
                                                    Rendre actif
                                                </label>
                                            </div>
                                        </div>

                                        {/* <div className="col-md-4 col-sm-12 p-0">
                                            <div
                                                className="aside__ctn"
                                                style={{
                                                    position: "sticky",
                                                    top: "130px",
                                                }}
                                            >
                                                <h5
                                                    style={{
                                                        color: "var(--color-txt)",
                                                        marginTop: "0",
                                                    }}
                                                >
                                                    Ventes{" "}
                                                </h5>
                                                <div className="form-row d-flex">
                                                    <div className="col-md-12 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="categorie_nom">
                                                                Commission{" "}
                                                            </label>
                                                            <div className="input-group d-flex">
                                                                <input
                                                                    id="item_prix_achat"
                                                                    name="item_prix_achat"
                                                                    className="input-brand-sm form-control br-xs"
                                                                    type="number"
                                                                    placeholder="0"
                                                                />
                                                                <div className="input-group-prepend">
                                                                    <span
                                                                        className="input-brand-sm br-xs"
                                                                    >
                                                                        %
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <span className="input__tips">
                                                                Si cet
                                                                collaborteur est
                                                                un vendeur, vous
                                                                pouvez
                                                                specificer sa
                                                                commission sur
                                                                les ventes.
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-12 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="compte_prenom">
                                                                Taux horaire{" "}
                                                            </label>
                                                            <div className="input-group d-flex">
                                                                <input
                                                                    id="item_prix_achat"
                                                                    name="item_prix_achat"
                                                                    className="input-brand-sm form-control br-xs"
                                                                    type="number"
                                                                    placeholder="0"
                                                                />
                                                                <div className="input-group-prepend">
                                                                    <span
                                                                        className="input-brand-sm br-xs"
                                                                    >
                                                                        HTG
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <span className="input__tips">
                                                                Cout horaire de
                                                                cette ressource.
                                                                Necessaire pour
                                                                le calcul des
                                                                couts de
                                                                projets.
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div> */}
                                    </div>
                                    <div className="cust-card-footer p-sticky for-p-sticky inner">
                                        <span className="rounded__design__left"></span>
                                        <span className="rounded__design__right"></span>
                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                className="btn btn-brand-xs btn-br-xs"
                                                type="submit"
                                                disabled={processing || !isDirty}
                                            >
                                                {processing
                                                    ? "Modif en cours..."
                                                    : "Modifier officier"}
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

CollaborateursEditPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdUtilisateursCreate}
        />
    </AppLayout>
);

export default CollaborateursEditPage;
