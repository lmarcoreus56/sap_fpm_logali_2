import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";
import Filter from "sap/ui/model/Filter";
import ODataListBinding from "sap/ui/model/odata/v4/ODataListBinding";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import Title from "sap/m/Title";
import Context from "sap/ui/model/odata/v4/Context";
import FilterOperator from "sap/ui/model/FilterOperator";
import JSONModel from "sap/ui/model/json/JSONModel";
import MessageBox from "sap/m/MessageBox";
import View from "sap/ui/core/mvc/View";

/**
 * @namespace com.cristian.products.utils
 */

export default class Utils {

    public async crud(controller: Controller, action: string, bindingContext?: Context, model?: JSONModel): Promise<void | string> {
        const resourceBundle = ((controller.getOwnerComponent() as UIComponent).getModel("i18n") as ResourceModel).getResourceBundle() as ResourceBundle;
        const $this = this;

        if (action === 'create') {
            return await $this._create(controller);
        }

        return new Promise((resolve, reject) => {

            MessageBox.confirm(resourceBundle.getText("question") || 'no text defined', {
                actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
                emphasizedAction: MessageBox.Action.OK,
                onClose: async function (sAction: string): Promise<void | string> {
                    if (sAction === MessageBox.Action.OK) {
                        switch (action) {
                            case 'update': return await $this._update(controller, bindingContext, model); break;
                            case 'delete': return await $this._delete(controller, bindingContext); break;
                        }
                        resolve();
                    } else {
                        reject();
                    }
                }
            });

        });

    }

    private async _create(controller: Controller): Promise<string> {
        const model = (controller.getOwnerComponent() as UIComponent).getModel("products") as ODataModel;
        const bindList = model.bindList("/ProductsSet") as ODataListBinding;
        const context = bindList.create() as Context;
        await context.created();
        this.refresh(controller);
        const id = context.getProperty("ID");
        return id;
    }

    private async _update(controller: Controller, bindingContext?: Context, model?: JSONModel): Promise<void> {
        const view = controller.getView() as View;
        const $this = this;
        view.setBusy(true);
        return new Promise(async (resolve, reject) => {
            try {
                await bindingContext?.setProperty("product", model?.getProperty("/product"));
                await bindingContext?.setProperty("productName", model?.getProperty("/productName"));
                await bindingContext?.setProperty("description", model?.getProperty("/description"));
                await bindingContext?.setProperty("supplier_ID", model?.getProperty("/supplier_ID"));
                await bindingContext?.setProperty("category_ID", model?.getProperty("/category_ID"));
                await bindingContext?.setProperty("subCategory_ID", model?.getProperty("/subCategory_ID"));
                await bindingContext?.setProperty("stock_code", model?.getProperty("/stock_code"));
                await bindingContext?.setProperty("rating", model?.getProperty("/rating"));
                await bindingContext?.setProperty("price", model?.getProperty("/price"));
                await bindingContext?.setProperty("currency", "USD");
                $this.refresh(controller);
                view.setBusy(false);
                resolve();
            } catch (error) {
                view.setBusy(false);
                reject();
            }
        })


    }

    private async _delete(controller: Controller, bindingContext?: Context): Promise<void> {
        const $this = this;
        const view = controller.getView() as View;
        view.setBusy(true);
        return new Promise(async(resolve, reject) => {
            try {
                await bindingContext?.delete();
                $this.refresh(controller);
                view.setBusy(false);
                resolve();
            } catch (error) {
                reject();
                view.setBusy(false);
            }

        })

    }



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
            title.setText(resourceBundle.getText("count", [length]));
        })
    }

    public copy(bindingContext: Context): object {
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

    private refresh(controller: Controller): void {
        const model = (controller.getOwnerComponent() as UIComponent).getModel("products") as ODataModel;
        model.refresh();
    }

    public test(): void {
        const model = new ODataModel({
            serviceUrl: "/odata/v4/logali-group/",
            odataVersion: "4.0",
            autoExpandSelect: true,
            earlyRequests: true,
            operationMode: "Server",
            ignoreAnnotationsFromMetadata: true
        }) as ODataModel;
        const filter = new Filter("ID", FilterOperator.EQ, "6008fed1-0bcf-45cb-abb7-07adeb63f5a0");
        const bindList = model.bindList("/ProductsSet", undefined, undefined, filter, {
            $select: "product,productName"
        }) as ODataListBinding;
        bindList.requestContexts().then((contexts) => {
            console.log(contexts);
        })
    }


}