//@ui5-bundle my/tickets/Component-preload.js
sap.ui.predefine("my/tickets/Component", ["sap/ui/core/UIComponent"],function(t){"use strict";return t.extend("my.tickets.Component",{metadata:{manifest:"json"},init:function(){t.prototype.init.apply(this,arguments)}})});
sap.ui.require.preload({
	"my/tickets/manifest.json":'{"_version":"1.40.0","sap.app":{"id":"my.tickets","type":"application","dataSources":{"mainService":{"uri":"/odata/v4/ticket/","type":"OData","settings":{"odataVersion":"4.0"}}}},"sap.ui5":{"rootView":{"viewName":"my.tickets.view.Main","type":"XML","id":"main"},"dependencies":{"minUI5Version":"1.120.0","libs":{"sap.m":{},"sap.ui.core":{}}},"models":{"":{"dataSource":"mainService","type":"sap.ui.model.odata.v4.ODataModel","settings":{"synchronizationMode":"None","operationMode":"Server"}}},"flexBundle":false}}'
});
//# sourceMappingURL=Component-preload.js.map
