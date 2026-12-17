sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zorganizations/test/integration/pages/OrganizationList.gen",
	"ztsh/zorganizations/test/integration/pages/OrganizationObjectPage.gen"
], function (JourneyRunner, OrganizationListGenerated, OrganizationObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zorganizations') + '/test/flp.html#app-preview',
        pages: {
			onTheOrganizationListGenerated: OrganizationListGenerated,
			onTheOrganizationObjectPageGenerated: OrganizationObjectPageGenerated
        },
        async: true
    });

    return runner;
});

