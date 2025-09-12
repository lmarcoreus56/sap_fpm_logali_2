import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import Filter from "sap/ui/model/Filter";
import ODataListBinding from "sap/ui/model/odata/v4/ODataListBinding";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import Title from "sap/m/Title";
import Context from "sap/ui/model/odata/v4/Context";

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

    public copy (bindingContext : Context ) : object {
        let odata = {
            product: bindingContext.getProperty("product"),
            productName: bindingContext.getProperty("productName"),
            description: bindingContext.getProperty("description"),
            supplier_ID: bindingContext.getProperty("supplier_ID"),
            category_ID: bindingContext.getProperty("category_ID"),
            subCategory_ID: bindingContext.getProperty("subCategory_ID"),
            rating: bindingContext.getProperty("rating"),
            stock_code: bindingContext.getProperty("stock_code"),
            price: bindingContext.getProperty("price"),
            currency: bindingContext.getProperty("currency")
        }
        return odata;
    }
}