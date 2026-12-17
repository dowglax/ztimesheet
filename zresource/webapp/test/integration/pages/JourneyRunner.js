sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zresource/test/integration/pages/ResourceList.gen",
	"ztsh/zresource/test/integration/pages/ResourceObjectPage.gen"
], function (JourneyRunner, ResourceListGenerated, ResourceObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zresource') + '/test/flp.html#app-preview',
        pages: {
			onTheResourceListGenerated: ResourceListGenerated,
			onTheResourceObjectPageGenerated: ResourceObjectPageGenerated
        },
        async: true
    });

    return runner;
});

