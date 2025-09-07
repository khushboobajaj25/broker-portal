import React from "react";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import "../../../styles/Order/OrderActions/OrderActions.css";
import { ShoppingBag } from "@mui/icons-material";

interface OrderActionsProps {
    onPlaceOrderClick: () => void;
}

type ButtonConfig = {
    variant: "contained" | "outlined" | "text";
    startIcon: React.ReactNode;
    className: string;
    onClick?: () => void;
    label: string;
};

const OrderActions: React.FC<OrderActionsProps> = ({ onPlaceOrderClick }) => {
    const buttons: ButtonConfig[] = [
        {
            variant: "contained",
            startIcon: <ShoppingBag />,
            className: "place-order-button",
            onClick: onPlaceOrderClick,
            label: "Place Order"
        },
        {
            variant: "outlined",
            startIcon: <EditIcon />,
            className: "modify-orders-button",
            onClick: undefined,
            label: "Modify Orders"
        },
        {
            variant: "outlined",
            startIcon: <CloseIcon />,
            className: "cancel-selected-button",
            onClick: undefined,
            label: "Cancel Selected"
        }
    ];
    return (
        <div className="order-actions-buttons order-actions-container">
            {buttons.map((button, index) =>
                <Button
                    key={index}
                    variant={button.variant}
                    startIcon={button.startIcon}
                    className={button.className}
                    onClick={button.onClick}
                >
                    {button.label}
                </Button>
            )}
        </div>
    );
};

export default OrderActions;
