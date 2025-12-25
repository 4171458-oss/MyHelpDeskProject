// canCreateTicket/canUpdateTicket/canAdmin
export function canCreateTicket(userRole: string): boolean {
    const allowedRoles = ["customer"];
    return allowedRoles.includes(userRole);
}
export function canUpdateTicket(userRole: string): boolean {
    const allowedRoles = ["admin", "agent"];
    return allowedRoles.includes(userRole);
}
export function canAdmin(userRole: string): boolean {
    return userRole === "admin";
}
