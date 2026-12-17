sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zactivities/test/integration/pages/ActivityList.gen",
	"ztsh/zactivities/test/integration/pages/ActivityObjectPage.gen"
], function (JourneyRunner, ActivityListGenerated, ActivityObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zactivities') + '/test/flp.html#app-preview',
        pages: {
			onTheActivityListGenerated: ActivityListGenerated,
			onTheActivityObjectPageGenerated: ActivityObjectPageGenerated
        },
        async: true
    });

    return runner;
});

