import React, { useState } from "react";

const QuantiteObjet = ({index, id, qte, onHandleChangeQteProduit, onIncrementQteProduit, onDecrementQteProduit}) => {
    // const [editTaskMode, setEditTaskMode] = useState(false);
	const [updatingQte, setUpdatingQte] = useState(qte);

    return (
        <>
            <div className="input-group d-flex">
                <div className="input-group-prepend d-flex">
                    <button
                        className="btn btn-brand-xs btn-br-xs decrement__btn"
                        disabled={updatingQte <= 1 ? true : false}
                        onClick={(e) => {
                            e.preventDefault();
                            setUpdatingQte((qte) => Number(qte-1));
                            onDecrementQteProduit(index, Number(qte))
                        }}
                        type="button"
                    >-</button>
                </div>
                <input
                    name="qte_produit_unitaire"
                    style={{
                        width: "60px",
                        textAlign: "center",
                    }}
                    className="input-brand-sm form-control"
                    type="text"
                    placeholder="1"
                    id={id}
                    value={Number(qte <= 0 ? 1 : qte)}
                    // value={!updatingQte ? 1 : updatingQte}
                    onChange={(e) => {
                        e.preventDefault();
                        setUpdatingQte(Number(e.currentTarget.value <= 0 ? 1 : e.currentTarget.value));
                        onHandleChangeQteProduit(index, Number(e.currentTarget.value === 0 ? 1 : e.currentTarget.value))
                    }}
                    // onFocus={(e) => e.preventDefault()}
                    onKeyPress={(e) => { e.key === 'Enter' && e.preventDefault(); }}
                />
                <div className="input-group-prepend d-flex">
                    <button
                        className="btn btn-brand-xs btn-br-xs increment__btn"
                        onClick={(e) => {
                            e.preventDefault();
                            setUpdatingQte((qte) => Number(qte+1));
                            onIncrementQteProduit(index, Number(qte))
                        }}
                        type="button"
                    >+</button>
                </div>
            </div>
        </>
    );
};

export default QuantiteObjet;
