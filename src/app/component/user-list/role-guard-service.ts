import { CanActivate, CanActivateFn, Router } from "@angular/router";
import { AuthService } from "./auth-service";
import { inject } from "@angular/core";


export const RoleGuardService: CanActivateFn = (route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);
    const role = auth.getRole();
    const allowed = (route.data &&
        (route.data['roles'] as string[])) || [];
    if(!auth.isAuthenticated()) {
        router.navigate(['/login']);
        return false;
    }

    if(!allowed || allowed.length === 0) 
        return true;
    if(allowed.includes(role || ''))
        return true;
    router.navigate(['/dashboard']);
    return false;
}