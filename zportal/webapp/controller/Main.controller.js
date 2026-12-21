sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/ActionSheet",
    "sap/m/Button",
    "sap/m/MessageToast"
], function (Controller, JSONModel, ActionSheet, Button, MessageToast) {
    "use strict";

    return Controller.extend("ztsh.zportal.controller.Main", {

        onInit: function () {
            this.getView().setModel(new JSONModel({ admin: false }), "view");
        },

        onAdminPress: function () {
            this.getView().getModel("view").setProperty("/admin", true);
        },

        onBackPress: function () {
            this.getView().getModel("view").setProperty("/admin", false);
        },

        onBlockPress: function (oEvent) {
            var oTile = oEvent.getSource();
            var oBlock = oTile.getBindingContext("tiles").getObject();
            var aApps = oBlock.apps || [];

            if (aApps.length === 1) {
                this._navigate(aApps[0]);
                return;
            }
            this._openSheet(oTile, aApps);
        },

        _openSheet: function (oOpener, aApps) {
            if (this._oSheet) {
                this._oSheet.destroy();
            }
            this._oSheet = new ActionSheet({
                placement: "Auto",
                buttons: aApps.map(function (oApp) {
                    return new Button({
                        text: oApp.text,
                        enabled: !!oApp.semanticObject,
                        press: this._navigate.bind(this, oApp)
                    });
                }, this)
            });
            this.getView().addDependent(this._oSheet);
            this._oSheet.openBy(oOpener);
        },

        _navigate: function (oApp) {
            var oBundle = this.getView().getModel("i18n").getResourceBundle();

            if (!oApp.semanticObject) {
                MessageToast.show(oBundle.getText("notConfigured"));
                return;
            }
            if (!(sap.ushell && sap.ushell.Container)) {
                MessageToast.show(oBundle.getText("noFlp"));
                return;
            }
            sap.ushell.Container.getServiceAsync("CrossApplicationNavigation").then(function (oNav) {
                oNav.toExternal({
                    target: {
                        semanticObject: oApp.semanticObject,
                        action: oApp.action
                    }
                });
            });
        }
    });
});