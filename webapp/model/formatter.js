sap.ui.define([], function () {
    "use strict";
    return {
        getPriorityColor: function (priority) {
            switch (priority) {
                case "Failed":
                    return "Error"; 
                case "In Time":
                    return "Success"; 
                case "Late":
                    return "Warning";
                default:
                    return "None"; 
            }
        }
    };
});