import GuestLayout from "@/Layouts/GuestLayout";
import InputError from "@/Components/InputError";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Head, useForm } from "@inertiajs/react";
import { screenLoaderFadeOutAnimation } from "@/Helpers/Helpers";
import { useEffect } from "react";
import { useLaravelReactI18n } from "laravel-react-i18n";

export default function ForgotPassword({ status }) {
    const { t } = useLaravelReactI18n();
    useEffect(() => {
        screenLoaderFadeOutAnimation();
    }, []);

    const { data, setData, post, processing, errors, isDirty } = useForm({
        email: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("admin.password.email"));
    };

    return (
        <GuestLayout>
            <Head title={t("Forgot password")} />

            <h4 style={{ color: "var(--color-txt)", marginTop: "50px" }}>
                Mot de passe oublié
            </h4>
            <p style={{ fontWeight: "450" }} className="">
                {t(
                    "Forgot your password? No problem. Just let us know your email address and we will email you a password reset link that will allow you to choose a new one."
                )}
            </p>

            {status && (
                <div className="mb-4 font-medium text-sm text-green-600">
                    {status}
                </div>
            )}


            <form onSubmit={submit}>
                <TextInput
                    id="email"
                    type="email"
                    name="email"
                    placeholder={"Renseigner votre adresse e-mail"}
                    value={data.email}
                    className="mt-1 block w-full input-brand-sm form-control br-xs"
                    isFocused={true}
                    onChange={(e) => setData("email", e.target.value)}
                />

                <InputError
                    message={errors.email}
                    className="mt-2 error-msg mb-10px"
                />

                <div className="flex items-center justify-end mt-10px">
                    <button
                        type="submit"
                        className="btn btn-brand-xs btn-br-xs mt-10px"
                        disabled={processing || !isDirty}
                    >
                        {t("Réinitialiser mot de passe")}
                        {/* {t("Email Password Reset Link")} */}
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
