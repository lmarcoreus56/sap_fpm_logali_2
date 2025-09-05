import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import Filter from "sap/ui/model/Filter";
import ODataListBinding from "sap/ui/model/odata/v4/ODataListBinding";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import Title from "sap/m/Title";

/**
 * @namespace com.cristian.products.utils
 */

export default class Utils {

    public getCount(controller: Controller, filters: Filter[]): void {

        const model = (controller.getOwnerComponent() as UIComponent).getModel("products") as ODataModel;
        const bindlist = model.bindList("/ProductsSet") as ODataListBinding;
        bindlist.filter(filters);

        const resourceBundle = ((controller.getOwnerComponent() as UIComponent)
                                .getModel("i18n") as ResourceModel)
                                .getResourceBundle() as ResourceBundle;

        bindlist.requestContexts().then((contexts) => {
            const length = contexts.length;
            const title = controller.byId("title") as Title;
            title.setText(resourceBundle.getText("count",[length]));
        })




    }
}