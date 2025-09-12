import Button from "sap/m/Button";
import JSONModel from "sap/ui/model/json/JSONModel";
import BaseController from "./BaseController";
import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import FlexBox from "sap/m/FlexBox";
import VBox from "sap/m/VBox";
import Context from "sap/ui/model/odata/v4/Context";
import Utils from "../utils/Utils";
import Validator from "../utils/Validator";
import Control from "sap/ui/core/Control";
import SimpleForm from "sap/ui/layout/form/SimpleForm";
import UIComponent from "sap/ui/core/UIComponent";

/**
 * 
 * @namespace com.cristian.BaseController
 */

export default class Details extends BaseController {

    id: string;

    action: string;

    formFragments: VBox[] = [];

    public onInit(): void {

        const router = this.getRouter();
        router.getRoute("RouteDetails")?.attachPatternMatched(this.onMatchObject.bind(this));

    }

    private loadModel(): void {
        const data = {
            product: "",
            productName: "",
            description: "",
            supplier_ID: "",
            Category_ID: "",
            subCategory: "",
            price: null,
            currency: "USD"
        };
        const model = new JSONModel(data);
        this.setModel(model, "form");
    }

    private onMatchObject(event: Route$PatternMatchedEvent): void {


        //reset
        this.loadModel();

        const arg = event.getParameter("arguments") as any;
        const action = arg.action as string;
        const id = arg.ID as string;
        this.id = id;
        this.action = action;
        const view = this.getView();
        const $this = this;

        view?.bindElement({
            path: "/ProductsSet(" + id + ")",
            model: 'products',
            parameters: {
                $select: 'product,productName,description,supplier_ID,category_ID,subCategory_ID,stock_code,rating,price,currency'
            },
            events: {
                dataRequested: function () {
                    view.setBusy(true);
                },
                dataReceived: function () {
                    view.setBusy(false);
                    if ($this.action === 'create') {
                        $this.toggleButtonsAndView(true);
                    } else {
                        $this.showFormFragment('Display');
                    }
                }
            }
        });
    }

    private validate(): boolean {
        const vbox = this.formFragments[1] as VBox;
        const aggregations = vbox.getAggregation("items") as Control[];
        const simpleForms = aggregations[0] as SimpleForm;
        const validate = new Validator(this.getOwnerComponent() as UIComponent);
        return validate.validate(simpleForms);
    }

    public handleEditPress(): void {
        const bindingContext = this.getView()?.getBindingContext("products") as Context;
        const formModel = this.getModel("form") as JSONModel;
        const utils = new Utils();
        formModel.setData(utils.copy(bindingContext));
        this.toggleButtonsAndView(true);
    }

    public handleDeletePress(): void {
        this.onCloseDetails();
    }

    public handleCancelPress(): void {
        this.toggleButtonsAndView(false);
    }

    public handleSavePress(): void {
        if (this.validate()) {
            this.toggleButtonsAndView(false);
        }
    }

    private toggleButtonsAndView(bEdit: boolean): void {
        (this.byId("edit") as Button).setVisible(!bEdit);
        (this.byId("save") as Button).setVisible(bEdit);
        (this.byId("cancel") as Button).setVisible(bEdit);

        this.showFormFragment(bEdit ? "Change" : "Display");
    }

    public async showFormFragment(sFragmentName: string): Promise<void> {
        const formProduct = this.byId("formInformation") as FlexBox;
        formProduct.removeAllItems();
        const vbox = await this.getFormFragment(sFragmentName);

        vbox.bindElement({
            path: "/ProductsSet(" + this.id + ")",
            model: 'products'
        });

        formProduct.addItem(vbox);
        if (sFragmentName === 'Change') {
            this.validate();
        }
    }

    public async getFormFragment(sFragmentName: string): Promise<VBox> {
        const index = (sFragmentName === "Display") ? 0 : 1;

        const view = this.getView();
        let pFormFragment = this.formFragments[index];

        if (!pFormFragment) {
            pFormFragment = await <Promise<VBox>>this.loadFragment({
                id: view?.getId(),
                name: "com.cristian.products.fragments." + sFragmentName
            });
            console.log(pFormFragment);
            this.formFragments[index] = pFormFragment;
        }

        return pFormFragment;
    }

    public toggleFullScreen(): void {
        const vFullScreen = (this.getModel("view") as JSONModel).getProperty("/actionButtonsInfo/midColumn/fullScreen");
        (this.getModel("view") as JSONModel).setProperty("/actionButtonsInfo/midColumn/fullScreen", !vFullScreen);

        if (!vFullScreen) {
            (this.getModel("view") as JSONModel).setProperty("/previousLayout", (this.getModel("view") as JSONModel)
                .getProperty("/layout"));
            (this.getModel("view") as JSONModel).setProperty("/layout", "MidColumnFullScreen");
        } else {
            (this.getModel("view") as JSONModel).setProperty("/layout", (this.getModel("view") as JSONModel).getProperty("/previousLayout"));
        }
    }

    public onCloseDetails(): void {
        const viewModel = this.getModel("view") as JSONModel;
        viewModel.setProperty("/layout", "OneColumn");
        const router = this.getRouter();
        router.navTo("RouteMaster");
    }



}