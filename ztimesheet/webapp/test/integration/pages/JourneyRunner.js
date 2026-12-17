sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/ztimesheet/test/integration/pages/TimeSheetHeaderList.gen",
	"ztsh/ztimesheet/test/integration/pages/TimeSheetHeaderObjectPage.gen",
	"ztsh/ztimesheet/test/integration/pages/TimeSheetItemObjectPage.gen"
], function (JourneyRunner, TimeSheetHeaderListGenerated, TimeSheetHeaderObjectPageGenerated, TimeSheetItemObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/ztimesheet') + '/test/flp.html#app-preview',
        pages: {
			onTheTimeSheetHeaderListGenerated: TimeSheetHeaderListGenerated,
			onTheTimeSheetHeaderObjectPageGenerated: TimeSheetHeaderObjectPageGenerated,
			onTheTimeSheetItemObjectPageGenerated: TimeSheetItemObjectPageGenerated
        },
        async: true
    });

    return runner;
});

