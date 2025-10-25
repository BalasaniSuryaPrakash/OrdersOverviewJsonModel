sap.ui.define([], function () {
    "use strict";
    return {
        getPriorityColor: function (priority) {
            switch (priority) {
                case "Urgent":
                    return "Error"; 
                case "In time":
                    return "Success"; 
                case "Too late":
                    return "Warning";
                default:
                    return "None"; 
            }
        }
    };
});