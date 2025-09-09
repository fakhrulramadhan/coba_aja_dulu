import { usePage } from "@inertiajs/react";

export default function hasAnyPermission(permissions) {
    // destruct auth from usepage props 
    const {auth} = usePage().props;
    
    // DEBUG: Log untuk troubleshooting
    console.log('=== DEBUG PERMISSIONS ===');
    console.log('Auth object:', auth);
    console.log('All permissions:', auth?.permissions);
    console.log('Checking permissions:', permissions);
    
    let allPermissions = auth?.permissions || {};
    
    // define has permission is false
    let hasPermission = false;
    
    permissions.forEach(function(item) {
        console.log(`Checking permission: ${item}, exists: ${!!allPermissions[item]}`);
        // do it if permission is match with key
        if (allPermissions[item]) {
            // assign hasPermission to true
            hasPermission = true;
        }
    });
    
    console.log('Final result:', hasPermission);
    console.log('========================');
    
    return hasPermission;
}