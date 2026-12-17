sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztsh/zallocations/test/integration/pages/AllocationList.gen",
	"ztsh/zallocations/test/integration/pages/AllocationObjectPage.gen"
], function (JourneyRunner, AllocationListGenerated, AllocationObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztsh/zallocations') + '/test/flp.html#app-preview',
        pages: {
			onTheAllocationListGenerated: AllocationListGenerated,
			onTheAllocationObjectPageGenerated: AllocationObjectPageGenerated
        },
        async: true
    });

    return runner;
});

