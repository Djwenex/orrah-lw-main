import React from "react";

const NoProductAlert = () => {
    return (
        <div className="alert alert-warning alrt__warning">
            <h4>Pas de produits</h4>
            <p>Pas encore d'articles ou produits ajouté à votre entrepot.</p>
        </div>
    );
};

export default NoProductAlert;
