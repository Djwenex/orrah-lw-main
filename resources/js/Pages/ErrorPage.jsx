import Container from "@/Components/Main/Container";
import { screenLoaderFadeOutAnimation } from "@/Helpers/Helpers";
import SiteLayout from "@/Layouts/AppLayout";
import NestedLayout from "@/Layouts/NestedLayout";
import { Head, Link, usePage } from "@inertiajs/react";
import { useEffect } from "react";

const ErrorPage = ({ status }) => {
    const { auth } = usePage().props;
    const title = {
        503: "503: Service Unavailable",
        500: "500: Server Error",
        404: "404: Page non trouvée",
        403: "403: Forbidden",
    }[status];

    const description = {
        503: "Sorry, we are doing some maintenance. Please check back soon.",
        500: "Whoops, something went wrong on our servers.",
        404: "Sorry, the page you are looking for could not be found.",
        403: "Sorry, you are forbidden from accessing this page.",
    }[status];

    // const errorTitle = title;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
    }, []);

    return (
        <>
            <Head title={title} />
            {/* <div>
                <h1>{title}</h1>
                <div>{description}</div>
            </div> */}

            <section className="">
                <Container>
                    <div className="row  ctn-br-rad body-before">
                        <div className="cust-card">
                            <div className="cust-card-header">
                                <h3 style={{ margin: "0" }}>{title}</h3>
                            </div>
                            <div className="cust-card-body cust-m-h-300">
                                <div className="col-lg-12">
                                    <p>{description}</p>
                                    <Link style={{ marginTop: "10px" }} className="btn btn-brand-xs br" as="button" onClick={() => window.history.back()}>Retour</Link>
                                </div>
                            </div>
                            {/* <div className="cust-card-footer"></div> */}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

ErrorPage.layout = (page) => (
    <SiteLayout title={"Erreur"}>
        <NestedLayout children={page} />
    </SiteLayout>
);

export default ErrorPage;
