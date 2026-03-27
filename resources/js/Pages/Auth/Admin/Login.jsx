import { useEffect } from "react";
import Checkbox from "@/Components/Checkbox";
import GuestLayout from "@/Layouts/GuestLayout";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Head, Link, useForm } from "@inertiajs/react";
import { screenLoaderFadeOutAnimation } from "@/Helpers/Helpers";
import { useLaravelReactI18n } from "laravel-react-i18n";
// import '../../../css/app.css';

export default function Login({ status, canResetPassword }) {
    const { t } = useLaravelReactI18n();
    const { data, setData, post, processing, errors, reset, isDirty } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        return () => {
            reset("password");
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();

        post(route("admin.login"));
    };

    return (
        <GuestLayout>
            <Head title="Se connecter | Administration" />

            {status && (
                <div className="mb-4 font-medium text-sm text-green-600">
                    {status}
                </div>
            )}

            <h4 style={{ color: "var(--color-txt)", marginTop: "50px" }}>
                Connexion
            </h4>
            <form onSubmit={submit}>
                <div className="mb-10px">
                    <InputLabel htmlFor="email" value={t("Email")} />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        placeholder={"Adresse mail"}
                        value={data.email}
                        className={`input-brand-sm form-control br-xs ${errors.email && "input-error"}`}
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData("email", e.target.value)}
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mb-10px">
                    <InputLabel htmlFor="password" value={t("Password")} />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        placeholder={"Mot de passe"}
                        value={data.password}
                        className={`input-brand-sm form-control br-xs ${errors.password && "input-error"}`}
                        autoComplete="current-password"
                        onChange={(e) => setData("password", e.target.value)}
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="block mt-4 mb-10px">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData("remember", e.target.checked)
                            }
                        />
                        <span className="ms-7px text-sm text-gray-600">
                            {t("Remember me")}
                        </span>
                    </label>
                </div>

                <div className="flex flex-column items-center justify-end mt-4">
                    <button
                        type="submit"
                        className="btn btn-brand-xs btn-br-xs"
                        disabled={processing || !isDirty}
                    >
                        <span className={"icon-log-in"}></span>{" "}
                        {processing ? "Connexion..." : t("Log in")}
                    </button>

                    {canResetPassword && (
                        <Link
                            href={route("admin.password.request")}
                            className="ms-10px c-fw-500"
                        >
                            {t("Forgot your password?")}
                        </Link>
                    )}
                </div>
            </form>
        </GuestLayout>
    );
}
