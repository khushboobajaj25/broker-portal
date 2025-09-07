import React, { useState } from 'react'
import KpiDashboard from './KPI/KpiDashboard'
import OrderActions from '../components/Order/OrderActions/OrderActions'
import PlaceOrderModal from '../components/Order/PlaceOrderModal/PlaceOrderModal'

export default function AdminDashboard({ selectedClient }: { selectedClient: string }) {
    const [isModalOpen, setModalOpen] = useState(false);

    const handleOpenModal = () => {
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
    };
    return (
        <>
            <KpiDashboard selectedClient={selectedClient} />
            <OrderActions onPlaceOrderClick={handleOpenModal} />
            <PlaceOrderModal open={isModalOpen} onClose={handleCloseModal} />
        </>
    )
}
