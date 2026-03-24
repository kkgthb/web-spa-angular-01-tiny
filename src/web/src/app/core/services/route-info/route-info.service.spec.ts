import { TestBed } from '@angular/core/testing';
import { RouteInfoService } from "./route-info.service";
import { Router } from '@angular/router';
import { routes as realAppRoutes } from 'app/app.routes';

describe('Route info service, when real data is used (integration test)', () => {
    let service: RouteInfoService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                RouteInfoService,
                {
                    provide: Router,
                    useValue: {
                        config: realAppRoutes,
                    },
                },
            ]
        });

        service = TestBed.inject(RouteInfoService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('returned route-data checks', () => {
        let routesFromInfoService: Array<{ path: string; data?: any }>;

        beforeEach(() => {
            routesFromInfoService = service.getRoutesForE2ETesting();
        });

        it('should have at least 1 route, because the real data does at this point', () => {
            expect(routesFromInfoService.length).toBeGreaterThan(0);
        });

        it('should have the same number of routes as the real data, minus wildcards in the real data', () => {
            expect(routesFromInfoService.length).toEqual(realAppRoutes.filter(
                route => route.path !== '**'
            ).length);
        });

    });

});