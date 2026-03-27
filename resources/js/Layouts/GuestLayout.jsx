import "../../css/style.min.css";
import "../../css/admin/queries.css";
import "../../css/admin/main.css";
import "../../css/admin/connection.css";
import "../../css/__icostyle_a.css";
import PNHLogo from "../../../public/imgs/logos/PNH-logo.jpg";
import PNHLogoPNG from "../../../public/imgs/logos/PNH-logo.png";
import ORRAHLogoPNGv1 from "../../../public/imgs/logo/orrah-logo.png";
import ORRAHLogoPNG from "../../../public/imgs/favicon/android-chrome-192x192.png";
import imgBg from "../../../public/imgs/backgrounds/bg2.jpg";
// import '../../css/app.css';
import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";
import { useLaravelReactI18n } from "laravel-react-i18n";

export default function Guest({ children }) {
    const {
        t
    } = useLaravelReactI18n();
    return (
        <div className="d-flex conn__ctn">
            <div className="conn__main">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">{children}</div>
                    </div>
                </div>
            </div>

            <div className="conn__aside d-flex">
                {/* <div className="bg__img">
                    <img src={imgBg} alt="" />
                </div> */}

                {/* <Link href="/">Home</Link> */}

                <div className="logo__ctn d-flex">
                    <Link href={route('admin.login')} className="img__ctn">
                        <img src={ORRAHLogoPNG} alt="Logo de la PNH" />
                    </Link>
                    <div className="txt__ctn d-flex flex-column justify-content-center">
                        {/* <h3>PNH</h3> */}
                        <h3 style={{ marginTop: "0", marginBottom: "0" }}>ORRAH - ADMIN</h3>
                        {/* <h4>Brigade de Protection des Mineurs</h4> */}
                    </div>
                </div>
                <div className="row d-flex">
                    {/* <div className="row ctn-br-rad footer-before"> */}
                    {/* <div className="cust-card"> */}
                    {/* <div className="col-lg-12"> */}
                    <span className="signature">
                        <strong>2024</strong> ©{" "}
                        {/*{t("Developed by")}{" "}*/}
                        <a href="https://www.ds-system.com" target="_blank">
                        D&S System
                        </a>{" "}
                        {/* SYSGES-BPM - v0.1.0 - {t("Developed by DGPNH")} */}
                    </span>
                    {/* </div> */}
                    {/* </div> */}

                    {/* <span className="ms-auto">v0.0.1</span> */}
                </div>
            </div>
        </div>
    );
}
