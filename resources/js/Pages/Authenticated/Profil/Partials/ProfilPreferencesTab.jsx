import { useEffect, useContext, useRef, useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Select from "react-select";
// import * as Tabs from "@radix-ui/react-tabs";
import { useLaravelReactI18n } from "laravel-react-i18n";

import { SubMenuContext } from "@/Components/Main/Main";
import { scrollToTop, perPages } from "@/Helpers/Helpers";

const ProfilPreferencesTab = () => {
    const user = usePage().props.auth.user;
    const dataTimezones = usePage().props.timezones;
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const openSubMenu = useContext(SubMenuContext);

    const [timezones, setTimezones] = useState(
        dataTimezones.map((t) => ({
            id: t.id,
            value: t.id,
            label: `${t.name} (${t.offset})`,
            tz_default: t.tz_default,
        }))
    );

    // const perPages = [
    //     {
    //         id: 1,
    //         value: 15,
    //         label: 15,
    //     },
    //     {
    //         id: 2,
    //         value: 30,
    //         label: 30,
    //     },
    //     {
    //         id: 3,
    //         value: 50,
    //         label: 50,
    //     },
    //     {
    //         id: 4,
    //         value: 100,
    //         label: 100,
    //     },

    //     {
    //         id: 5,
    //         value: 250,
    //         label: 250,
    //     },
    //     {
    //         id: 6,
    //         value: 400,
    //         label: 400,
    //     },
    //     {
    //         id: 7,
    //         value: 500,
    //         label: 500,
    //     },
    //     {
    //         id: 8,
    //         value: 1000,
    //         label: 1000,
    //     },
    // ];

    const initialData = {
        per_page: user.get_preferences_relation?.per_page
            ? perPages.filter((p) => p.value === user.get_preferences_relation.per_page)[0].value
            : perPages[0].value,
        // timezone: timezones.filter((t) =>
        // !user.get_preferences_relation?.get_timezone_relation
        // ? user
        //       .get_default_company_relation[0]
        //       .get_timezone_relation
        //     ? t.value ===
        //       user
        //           .get_default_company_relation[0]
        //           .get_timezone_relation
        //           .id
        //     : t.tz_default === 1
        // : user.get_preferences_relation.get_timezone_relation
        // ? t.value ===
        //   user
        //       .get_preferences_relation.get_timezone_relation
        //       .id
        // : t.tz_default === 1
        // )[0].value,
    };
    const {
        data,
        setData,
        put,
        reset,
        clearDefaults,
        processing,
        hasErrors,
        errors,
        isDirty,
    } = useForm(initialData);

    useEffect(() => {
        scrollToTop();
    }, []);

    const handleUpdateProfiPreferences = (e) => {
        e.preventDefault();
        // console.log("Submitted: ", e);
        // console.log(data);
        put(route("admin.profil.preferences.update"), {
            preserveScroll: true,
            onSuccess: () => [reset(), scrollToTop()],
        });
    };

    return (
        <>
            <form onSubmit={handleUpdateProfiPreferences}>
                <div className="cust-card shadow-none">
                    <div className="cust-card-header flex-column">
                        <h5
                            style={{
                                margin: "0",
                                // fontWeight: "450",
                                color: "var(--color-txt)",
                            }}
                        >
                            {t("Preferences")}
                        </h5>

                        {/* <hr /> */}
                    </div>
                    <div className="cust-card-body cust-shadow">
                        <div
                            className={`p-0-forced ${
                                openSubMenu ? "col-md-12" : "col-md-8"
                            }`}
                        >
                            {/* <p>D'autres parametres</p> */}
                            <p
                                style={{
                                    // marginBottom: "0",
                                    fontWeight: "450",
                                }}
                            >
                                Les champs marqués d'un ast&eacute;risque (
                                <span className="__ast">*</span>) sont
                                obligatoires.
                            </p>

                            <div className="form-row d-flex">
                                <div
                                    className={
                                        "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                    }
                                >
                                    <div className="form-group">
                                        <label htmlFor="langue">
                                            Choix de langue{" "}
                                            {/* <span className="__ast">*</span> */}
                                        </label>
                                        <Select
                                            id="langue"
                                            name="langue"
                                            className="custom-select-container"
                                            classNamePrefix="custom-select"
                                            classNames={{
                                                control: (state) =>
                                                    state.isFocused
                                                        ? "is__focused"
                                                        : "",
                                            }}
                                            // ref={selectFournisseursInputRef}
                                            options={[
                                                {
                                                    id: 1,
                                                    value: "fr",
                                                    label: "Francais",
                                                },
                                                {
                                                    id: 1,
                                                    value: "en",
                                                    label: "Anglais",
                                                },
                                            ]}
                                            // defaultValue={
                                            //     user.per_page
                                            //         ? perPages.filter(
                                            //               (p) =>
                                            //                   p.value ===
                                            //                   parseInt(
                                            //                       user.per_page
                                            //                   )
                                            //           )
                                            //         : perPages[0]
                                            // }
                                            // isClearable
                                            isSearchable
                                            placeholder="---"
                                            loadingMessage={() =>
                                                "Recherche..."
                                            }
                                            noOptionsMessage={() => (
                                                <>
                                                    <span>
                                                        Timezone non trouvé.
                                                    </span>{" "}
                                                </>
                                            )}
                                            // onChange={(e) =>
                                            //     setData("per_page", e.value)
                                            // }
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
                                    <div className="form-group d-flex flex-column">
                                        <label htmlFor="statut">
                                            Thème sombre{" "}
                                            {/* <span className="__ast">*</span> */}
                                        </label>
                                        <label className="switch">
                                            <input
                                                id="statut"
                                                name="statut"
                                                type="checkbox"
                                                checked={data.statut}
                                                // onChange={(e) =>
                                                //     setDeviseStatut(
                                                //         (prevState) =>
                                                //             !prevState
                                                //     )
                                                // }
                                            />
                                            <span className="slider round icon-check3"></span>
                                        </label>
                                        {/* <label
                                            className="lbl-brand mb-0 ms-10px"
                                            htmlFor="statut"
                                        >
                                            Rendre active
                                        </label> */}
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
                                        <label htmlFor="per_page">
                                            Nombre d'entité par page à afficher par
                                            défaut{" "}
                                            <span className="__ast">*</span>
                                        </label>
                                        <Select
                                            id="per_page"
                                            name="per_page"
                                            className="custom-select-container"
                                            classNamePrefix="custom-select"
                                            classNames={{
                                                control: (state) =>
                                                    state.isFocused
                                                        ? "is__focused"
                                                        : "",
                                            }}
                                            // ref={selectFournisseursInputRef}
                                            options={perPages}
                                            defaultValue={
                                                user.get_preferences_relation?.per_page
                                                    ? perPages.filter(
                                                          (p) =>
                                                              p.value ===
                                                              parseInt(
                                                                  user.get_preferences_relation.per_page
                                                              )
                                                      )
                                                    : perPages[0]
                                            }
                                            // isClearable
                                            isSearchable
                                            placeholder="---"
                                            loadingMessage={() =>
                                                "Recherche..."
                                            }
                                            noOptionsMessage={() => (
                                                <>
                                                    <span>
                                                        Timezone non trouvé.
                                                    </span>{" "}
                                                </>
                                            )}
                                            onChange={(e) =>
                                                setData("per_page", e.value)
                                            }
                                            // isMulti={allowedMultiCategorie}
                                            // onSelectResetsInput={
                                            //     true
                                            // }
                                        />
                                    </div>
                                </div>
                            </div>
                            {/* <hr /> */}

                            {/* <div className="form-row d-flex">
                                <div
                                    className={
                                        "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                    }
                                >
                                    <div className="form-group">
                                        <label htmlFor="timezone">
                                            Fuseau horaire{" "}
                                            <span className="__ast">*</span>
                                        </label>
                                        <Select
                                            id="timezone"
                                            name="timezone"
                                            className="custom-select-container"
                                            classNamePrefix="custom-select"
                                            classNames={{
                                                control: (state) =>
                                                    state.isFocused
                                                        ? "is__focused"
                                                        : "",
                                            }}
                                            options={timezones}
                                            defaultValue={timezones.filter(
                                                (t) =>
                                                    !user.get_preferences_relation?.get_timezone_relation
                                                        ? user
                                                              .get_default_company_relation[0]
                                                              .get_timezone_relation
                                                            ? t.value ===
                                                              user
                                                                  .get_default_company_relation[0]
                                                                  .get_timezone_relation
                                                                  .id
                                                            : t.tz_default === 1
                                                        : user.get_preferences_relation.get_timezone_relation
                                                        ? t.value ===
                                                          user
                                                              .get_preferences_relation.get_timezone_relation
                                                              .id
                                                        : t.tz_default === 1
                                            )}
                                            isSearchable
                                            placeholder="Fuseau horaire"
                                            loadingMessage={() =>
                                                "Recherche..."
                                            }
                                            noOptionsMessage={() => (
                                                <>
                                                    <span>
                                                        Timezone non trouvé.
                                                    </span>{" "}
                                                </>
                                            )}
                                            onChange={(e) =>
                                                setData("timezone", e.value)
                                            }
                                        />
                                    </div>
                                </div>
                            </div> */}
                        </div>
                    </div>
                    <div className="cust-card-footer inner">
                        <span className="rounded__design__left"></span>
                        <span className="rounded__design__right"></span>
                        <div className="col-lg-12 p-0-forced">
                            <button
                                className="btn btn-brand-xs btn-br-xs"
                                type="submit"
                                disabled={!isDirty | processing}
                            >
                                {processing
                                    ? "Sauvegarde..."
                                    : "Sauvegarder les changements"}
                            </button>
                        </div>
                    </div>
                </div>
            </form>

            <div
                className="cust-card shadow-none mb-0"
                // style={{
                //     border: "2px solid var(--color-red)",
                // }}
            >
                <div
                    // style={{
                    //     border: "2px solid var(--color-red)",
                    //     marginLeft: "-2px",
                    //     marginRight: "-2px",
                    // }}
                    className="cust-card-body cust-shadow d-flex flex-column"
                >
                    <div className="col-md-12 p-0">
                        <Link
                            style={{
                                margin: "10px 0 5px",
                            }}
                            href={"#"}
                            className="btn btn-brand-xs btn-danger-brand br-brand"
                            as={"button"}
                            // onClick={
                            //     handleClickDeleteEnterprise
                            // }
                        >
                            {/* <span className={"icon-avatar"}></span>{" "} */}
                            Supprimer mon compte
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProfilPreferencesTab;
