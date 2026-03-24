import { Injectable } from "@angular/core";
import { Router } from "@angular/router";

@Injectable({ providedIn: 'root' })

export class RouteInfoService {
    constructor(private router: Router) { }

    getRoutesForE2ETesting(): Array<{ path: string; data?: any }> {
        // Get all routes from the router config
        const allRoutes = this.router.config;

        // Filter out wildcard routes
        const routesToReturn: Array<{ path: string; data?: any }> = allRoutes
            .filter(
                route => route.path !== '**'
            )
            .map(
                route => ({
                    path: route.path || '/',
                    data: route.data || {},
                })
            );

        // Return the filtered routes
        return routesToReturn;
    }
}