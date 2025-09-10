import JSONModel from "sap/ui/model/json/JSONModel";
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
    
    public toggleFullScreen () : void {
        const vFullScreen = (this.getModel("view") as JSONModel).getProperty("/actionButtonsInfo/midColumn/fullScreen");
        (this.getModel("view") as JSONModel).setProperty("/actionButtonsInfo/midColumn/fullScreen", !vFullScreen);

        if (!vFullScreen){
            (this.getModel("view") as JSONModel).setProperty("/previousLayout", (this.getModel("view") as JSONModel)
            .getProperty("/layout"));
            (this.getModel("view") as JSONModel).setProperty("/layout", "MidColumnFullScreen");
        } else {
            (this.getModel("view") as JSONModel).setProperty("/layout",(this.getModel("view") as JSONModel).getProperty("/previousLayout"));
        }
    }

    public onCloseDetails () : void {
        const viewModel = this.getModel("view") as JSONModel;
        viewModel.setProperty("/layout","OneColumn");
        const router = this.getRouter();
        router.navTo("RouteMaster");
    }


    
}