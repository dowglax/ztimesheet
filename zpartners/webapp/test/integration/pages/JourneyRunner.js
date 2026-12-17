sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zpartners/test/integration/pages/PartnerList.gen",
	"ztsh/zpartners/test/integration/pages/PartnerObjectPage.gen"
], function (JourneyRunner, PartnerListGenerated, PartnerObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zpartners') + '/test/flp.html#app-preview',
        pages: {
			onThePartnerListGenerated: PartnerListGenerated,
			onThePartnerObjectPageGenerated: PartnerObjectPageGenerated
        },
        async: true
    });

    return runner;
});

