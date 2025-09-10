import BaseController from "./BaseController";
import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";

/**
 * 
 * @namespace com.cristian.BaseController
 */

export default class Details extends BaseController {

    public onInit () : void {

        const router = this.getRouter();
        router.getRoute("RouteDetails")?.attachPatternMatched(this.onMatchObject.bind(this));

    }

    private onMatchObject (event : Route$PatternMatchedEvent) : void {
        const arg = event.getParameter("arguments") as any;
        const id = arg.ID as string;
        const view = this.getView();

        view?.bindElement({
            path: "/ProductsSet("+id+")",
            model: 'products'
        });

    }
    
}