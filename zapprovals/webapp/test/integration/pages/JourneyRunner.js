sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zapprovals/test/integration/pages/TimeSheetHeaderList.gen",
	"ztsh/zapprovals/test/integration/pages/TimeSheetHeaderObjectPage.gen",
	"ztsh/zapprovals/test/integration/pages/TimeSheetApprovalObjectPage.gen"
], function (JourneyRunner, TimeSheetHeaderListGenerated, TimeSheetHeaderObjectPageGenerated, TimeSheetApprovalObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zapprovals') + '/test/flp.html#app-preview',
        pages: {
			onTheTimeSheetHeaderListGenerated: TimeSheetHeaderListGenerated,
			onTheTimeSheetHeaderObjectPageGenerated: TimeSheetHeaderObjectPageGenerated,
			onTheTimeSheetApprovalObjectPageGenerated: TimeSheetApprovalObjectPageGenerated
        },
        async: true
    });

    return runner;
});

