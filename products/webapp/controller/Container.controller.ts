import JSONModel from "sap/ui/model/json/JSONModel";
import BaseController from "./BaseController";

/**
 * @namespace com.cristian.products.BaseController
 */

export default class Container extends BaseController {

    public onInit () : void {

        this.viewModel();

    }
    /*flexible column layout initial value*/
    private viewModel () : void {
        const data = {
            layout: "OneColumn",
            previousLayout: "",
            actionButtonsInfo: {
                midColumn:{
                    fullScreen: false
                }
            }
        }
        const model = new JSONModel(data);
        this.setModel(model, "view");
    }


}