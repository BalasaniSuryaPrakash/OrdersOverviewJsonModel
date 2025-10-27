sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "project1/model/formatter"
], function (Controller, Filter, FilterOperator,formatter) {
    "use strict";

    return Controller.extend("project1.controller.DetailView", {
         formatter: formatter,
        onInit: function () {
            
            this.getOwnerComponent().getRouter()
                .getRoute("RouteDetailView")
                .attachPatternMatched(this.onPatternMatched, this);
        },

        onPatternMatched: function (oEvent) {
            var index = oEvent.getParameter("arguments").index;
            var oView = this.getView();

            // Bind the view to the selected order
            oView.bindElement({
                path: "/orders/" + index,
                model: "JSONModel"
            });
        },

        onCloseDetailPress:function(){
            this.getOwnerComponent().getRouter().navTo("RouteMasterView");
        },

        onFilter: function () {
            var aFilter = [];
            var ProductName = this.getView().byId("idInputProductFilter").getValue();

            if (ProductName) {
                aFilter.push(new Filter("Product", FilterOperator.Contains, ProductName));
            }
            

            var oTable = this.getView().byId("idMTable");
            oTable.getBinding("items").filter(aFilter);
        }
    });
});



