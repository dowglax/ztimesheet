sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zdemands/test/integration/pages/DemandList.gen",
	"ztsh/zdemands/test/integration/pages/DemandObjectPage.gen"
], function (JourneyRunner, DemandListGenerated, DemandObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zdemands') + '/test/flp.html#app-preview',
        pages: {
			onTheDemandListGenerated: DemandListGenerated,
			onTheDemandObjectPageGenerated: DemandObjectPageGenerated
        },
        async: true
    });

    return runner;
});

