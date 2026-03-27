import React from "react";

const MenuItems = ({ children, ...props }) => {
	return (
		<ul {...props} className="navigation">
			{children}
		</ul>
	);
};

export default MenuItems;
