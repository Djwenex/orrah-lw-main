import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import DeleteUserForm from "./Partials/DeleteUserForm";
import UpdatePasswordForm from "./Partials/UpdatePasswordForm";
// import UpdateProfileInformationForm from "./Partials/UpdateProfileInformationForm";
import { Head } from "@inertiajs/react";
import { Suspense, lazy } from "react";
import "react-loading-skeleton/dist/skeleton.css";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

const UpdateProfileInformationForm = lazy(
    () => {
        return new Promise((resolve) => {
            setTimeout(() => resolve(import("./Partials/UpdateProfileInformationForm")), 300);
        });

    }
    // import("./Partials/UpdateProfileInformationForm")
);

export default function Edit({ auth, mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Profile
                </h2>
            }
        >
            <Head title="Profile" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <Suspense
                            fallback={
                                <SkeletonTheme
                                    baseColor={"#e4e4e4"}
                                    hightlightColor={"#fff"}
                                    duration={0.8}
                                >
                                    <Skeleton
                                        // baseColor={"#e4e4e4"}
                                        // hightlightColor={"#fff"}
                                        // duration={0.8}
                                        style={{
                                            height: "25px",
                                            marginBottom: "5px",
                                            borderRadius: "8px",
                                            width: "40%",
                                        }}
                                        className=""
                                    />
                                    <Skeleton
                                        // baseColor={"#e4e4e4"}
                                        // hightlightColor={"#fff"}
                                        // duration={0.8}
                                        style={{
                                            height: "25px",
                                            marginBottom: "15px",
                                            borderRadius: "8px",
                                            width: "70%",
                                        }}
                                        className=""
                                    />
                                    <Skeleton
                                        // baseColor={"#e4e4e4"}
                                        // hightlightColor={"#fff"}
                                        duration={0.8}
                                        style={{
                                            height: "215px",
                                            // marginBottom: "5px",
                                            borderRadius: "8px",
                                            // width: "40%",
                                        }}
                                        className=""
                                    />
                                </SkeletonTheme>
                            }
                        >
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                                className="max-w-xl"
                            />
                        </Suspense>
                    </div>

                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <UpdatePasswordForm className="max-w-xl" />
                    </div>

                    <div className="p-4 sm:p-8 bg-white shadow sm:rounded-lg">
                        <DeleteUserForm className="max-w-xl" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
