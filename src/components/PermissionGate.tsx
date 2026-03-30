import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";

export interface PermissionGateProps {
    permission: string;
    children: React.ReactNode;
    fallback?: React.ReactNode;
}

const PermissionGate: React.FC<PermissionGateProps> = ({ 
    permission, 
    children, 
    fallback = null 
}) => {
    const permissions = useSelector((state: RootState) => state.user.currentUser.permissions);

    if (!permissions.includes(permission)) {
        return <>{fallback}</>;
    }

    return <>{children}</>;
};

export default PermissionGate;
