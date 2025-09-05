import Controller from "sap/ui/core/mvc/Controller";
import View from "sap/ui/core/mvc/View";
import Router from "sap/ui/core/routing/Router";
import UIComponent from "sap/ui/core/UIComponent";
import Model from "sap/ui/model/Model";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import ResourceModel from "sap/ui/model/resource/ResourceModel";

/**
 * @namespace com.cristian.BaseController
 */

export default class BaseController extends Controller {

    /**This is a base controller for the application.**
     * It provides common functionality that can be reused across different controllers.
     * It can handle routing, data binding, and event management.
     * It may also include utility methods for managing views and handling user interactions.
     */

    getRouter(): Router {
        return (this.getOwnerComponent() as UIComponent).getRouter();
    }

    getModel(name: string): Model {
        return this.getView()?.getModel(name) as Model;
    }

    setModel(model: Model, name: string): View | undefined {
        return this.getView()?.setModel(model, name);
    }

    getRourceBundle(): ResourceBundle {
        return ((this.getOwnerComponent() as UIComponent).getModel("i18n") as ResourceModel)?.getResourceBundle() as ResourceBundle;
    }

}