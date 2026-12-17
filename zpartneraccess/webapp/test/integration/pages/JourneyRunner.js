sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zpartneraccess/test/integration/pages/PartnerAccessList.gen",
	"ztsh/zpartneraccess/test/integration/pages/PartnerAccessObjectPage.gen"
], function (JourneyRunner, PartnerAccessListGenerated, PartnerAccessObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zpartneraccess') + '/test/flp.html#app-preview',
        pages: {
			onThePartnerAccessListGenerated: PartnerAccessListGenerated,
			onThePartnerAccessObjectPageGenerated: PartnerAccessObjectPageGenerated
        },
        async: true
    });

    return runner;
});

