sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/ztasktactivities/test/integration/pages/TaskActivityList.gen",
	"ztsh/ztasktactivities/test/integration/pages/TaskActivityObjectPage.gen"
], function (JourneyRunner, TaskActivityListGenerated, TaskActivityObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/ztasktactivities') + '/test/flp.html#app-preview',
        pages: {
			onTheTaskActivityListGenerated: TaskActivityListGenerated,
			onTheTaskActivityObjectPageGenerated: TaskActivityObjectPageGenerated
        },
        async: true
    });

    return runner;
});

