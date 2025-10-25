sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Sorter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
     "project1/model/formatter"
], (Controller,Sorter,Filter,FilterOperator,formatter) => {
    "use strict";

    return Controller.extend("project1.controller.MasterView", {
        formatter: formatter,
        onInit() {
        },
   onSearch: function(oEvent) {
            var value = oEvent.getParameter("newValue");
            var aFilters = [];
            if (value !== "") {
                var oFilter = new Filter("customer", FilterOperator.Contains, value);
                aFilters.push(oFilter);
            }
            this.getView().byId("newIdList").getBinding("items").filter(aFilters);
        },
        sortAsc:function(){
            var oSorter=new Sorter("customer",false);
            this.getView().byId("newIdList").getBinding("items").sort(oSorter);
        },
        
        sortDesc:function(){
            var oSorter=new Sorter("customer",true);
            this.getView().byId("newIdList").getBinding("items").sort(oSorter);
        },
        
        onSelChange:function(oEvent){
            var oList=oEvent.getParameter("listItem");
            let sPath=oList.getBindingContextPath();
            console.log(sPath);
            let aItems=sPath.split("/");
            let index=aItems[aItems.length-1];
 
                this.getOwnerComponent().getRouter().navTo("RouteDetailView",{
                    index:index
                });
                
            } 
        
    });
});